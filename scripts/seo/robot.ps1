# La journee du robot editorial de Test Civique France, dans une fenetre de terminal visible.
#
# Lance par la tache planifiee "TestCivique Robot SEO" (voir installer-tache.ps1),
# ou a la main :  powershell -ExecutionPolicy Bypass -File scripts\seo\robot.ps1
#
# Jumeau de CosmetWiki\scripts\seo\robot.ps1, lui-meme jumeau de ceux de
# MemoryPilot et de RevealChat. Ce script ne decide rien : il garde le PC
# eveille, attend le reseau, attend son tour pour Chrome, ouvre Chrome si
# besoin, puis tape `/article-du-jour` a Claude. Tout le reste est dans
# docs/seo/ROBOT.md.
#
# Pourquoi une session interactive et non `claude -p` : la fenetre reste ouverte a
# la fin, on peut lire ce que le robot a fait et lui poser une question.

$ErrorActionPreference = 'Stop'
$depot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
Set-Location $depot

$Host.UI.RawUI.WindowTitle = 'Test Civique France : robot editorial'

if (Test-Path (Join-Path $depot 'docs\seo\PAUSE')) {
  Write-Host 'docs/seo/PAUSE existe : le robot est en pause, rien a faire aujourd''hui.'
  exit 0
}

# Le PC reste eveille pendant toute la journee du robot (reveille par la tache,
# Windows le rendort au bout de deux minutes sans clavier).
Add-Type -Namespace TestCivique -Name Veille -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint esFlags);'
[void][TestCivique.Veille]::SetThreadExecutionState([uint32]'0x80000003') # ES_CONTINUOUS | ES_SYSTEM_REQUIRED | ES_DISPLAY_REQUIRED : ecran allume, sinon Chrome fige son rendu

# Le reseau d'abord, trois minutes au plus.
$fin = (Get-Date).AddMinutes(3)
while (-not (Test-NetConnection 'api.anthropic.com' -Port 443 -InformationLevel Quiet -WarningAction SilentlyContinue)) {
  if ((Get-Date) -gt $fin) { Write-Host 'Pas de reseau apres 3 minutes : le robot s''arrete.'; exit 1 }
  Start-Sleep -Seconds 10
}

# GitHub accepte-t-il nos envois ? Du 05 au 07/11/2026, le compte actif de `gh`
# etait passe a lespassiones (proprietaire de CosmetWiki), qui n'a pas le droit
# d'ecrire sur ce depot : chaque push etait refuse (403), les articles restaient
# sur le PC et le site ne bougeait plus. Le depot a depuis son propre aide
# d'identifiants (git config --local credential.https://github.com.helper, compte
# brianbiendou). Ici on envoie d'abord ce qui serait reste en retard ; si GitHub
# refuse, on previent Brian par une fenetre et on ne lance pas la journee.
#
# Avant d'envoyer, on recupere ce que d'autres ont pousse depuis hier : l'agent de
# La Matinale corrige et pousse sur main depuis son propre worktree a 4 h. Sans ce
# pull, le depot local avait un commit de retard et le push etait refuse
# (non-fast-forward) alors qu'il n'y avait rien a envoyer (constate le 25/11/2026).
$bloque = Join-Path $depot 'docs\seo\PUSH-BLOQUE.txt'
$ErrorActionPreference = 'Continue'
$envoi = (git pull --rebase --autostash 2>&1 | Out-String)
$codeEnvoi = $LASTEXITCODE
if ($codeEnvoi -ne 0) {
  # Conflit : on remet le depot comme avant le pull, rien n'est ecrase.
  git rebase --abort 2>&1 | Out-Null
  $envoi = "git pull --rebase a echoue (conflit avec ce qui est sur GitHub ?), le depot est laisse tel quel.`r`n`r`n$envoi"
} else {
  $envoi = (git push 2>&1 | Out-String)
  $codeEnvoi = $LASTEXITCODE
}
$ErrorActionPreference = 'Stop'
if ($codeEnvoi -ne 0) {
  $msg = "Robot SEO Test Civique, $(Get-Date -Format 'dd/MM HH:mm') : GitHub refuse l'envoi des articles, rien ne part en ligne.`r`n`r`n$envoi`r`nCompte utilise par le depot : git config --local --get-all credential.https://github.com.helper"
  Set-Content -Path $bloque -Value $msg -Encoding utf8
  Write-Host $msg -ForegroundColor Red
  Start-Process powershell -WindowStyle Hidden -ArgumentList '-NoProfile', '-Command', "Add-Type -AssemblyName PresentationFramework; [void][System.Windows.MessageBox]::Show([IO.File]::ReadAllText('$bloque'), 'Test Civique : push bloque', 'OK', 'Error')"
  exit 1
}
if (Test-Path $bloque) { Remove-Item $bloque }

# Chrome se partage avec les robots de Cosme Check (6 h), RevealChat (7 h) et
# MemoryPilot (8 h) ; celui-ci passe a 7 h 30. Un seul pilote a la fois : le
# verrou nomme celui qui le tient et depuis quand. Le robot le libere a la fin
# de sa journee (`npm run seo:liberer`, derniere etape de ROBOT.md) ; s'il meurt
# avant, le verrou est tenu pour abandonne au bout de 150 minutes.
$verrou = 'C:\Projet\.robot-chrome.lock'
$moi = 'testcivique'
while (Test-Path $verrou) {
  $tenu = Get-Content $verrou -ErrorAction SilentlyContinue | Select-Object -First 1
  $age = (New-TimeSpan -Start (Get-Item $verrou).LastWriteTime -End (Get-Date)).TotalMinutes
  if ($tenu -eq $moi -or $age -gt 150) { break }
  Write-Host ("Chrome est pris par le robot {0} depuis {1:N0} min : j'attends mon tour." -f $tenu, $age)
  Start-Sleep -Seconds 60
}
Set-Content -Path $verrou -Value $moi -Encoding ascii

# Chrome doit tourner pour que l'extension Claude in Chrome reponde.
if (-not (Get-Process chrome -ErrorAction SilentlyContinue)) {
  Start-Process 'C:\Program Files\Google\Chrome\Application\chrome.exe'
  Start-Sleep -Seconds 25
}

# Chrome au premier plan, fenetre agrandie : ecran eteint ou fenetre en arriere-plan,
# Windows suspend le rendu de Chrome (captures qui expirent, champs qui ne prennent
# aucune saisie dans Search Console et le Planificateur, constate les 20 et 21/10/2026).
Add-Type -Namespace Robot -Name Fenetre -MemberDefinition '[DllImport("user32.dll")] public static extern bool ShowWindow(System.IntPtr h, int n); [DllImport("user32.dll")] public static extern bool SetForegroundWindow(System.IntPtr h);' -ErrorAction SilentlyContinue
Get-Process chrome -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | ForEach-Object {
  [void][Robot.Fenetre]::ShowWindow($_.MainWindowHandle, 3) # SW_MAXIMIZE
  [void][Robot.Fenetre]::SetForegroundWindow($_.MainWindowHandle)
}
$date = Get-Date -Format 'yyyy-MM-dd'
$outils = @(
  'Read', 'Edit', 'Write', 'Glob', 'Grep', 'WebSearch', 'WebFetch',
  'Bash(git pull *)', 'Bash(git status*)', 'Bash(git diff*)', 'Bash(git log*)',
  'Bash(git add *)', 'Bash(git commit *)', 'Bash(git push)', 'Bash(git restore --staged *)',
  'Bash(npm run *)', 'Bash(npx tsc *)', 'Bash(node scripts/seo/*)', 'Bash(node scripts/essai-contacts.mjs)',
  'PowerShell(npm run *)', 'PowerShell(git status*)', 'PowerShell(git diff*)',
  'mcp__claude-in-chrome'
)

# La consigne passe AVANT --allowedTools, qui avale tout ce qui le suit.
# Windows PowerShell retire le `--` qui servirait a l'en separer : ne pas compter dessus.
claude '/article-du-jour' --model claude-opus-5-6 --effort medium --permission-mode auto --chrome `
  -n "Robot SEO Test Civique $date" --allowedTools @outils
