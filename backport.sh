git reset HEAD~1
rm ./backport.sh
git cherry-pick 4540c63a1202bb7ac6a22a2e45fe19cfa5dee542
echo 'Resolve conflicts and force push this branch.\n\nTo backport translations run: bin/i18n/merge-translations <release-branch>'
