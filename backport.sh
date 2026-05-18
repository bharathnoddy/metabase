git reset HEAD~1
rm ./backport.sh
git cherry-pick 05682e646ec70a27210287056a2dd54fc98c39ae
echo 'Resolve conflicts and force push this branch.\n\nTo backport translations run: bin/i18n/merge-translations <release-branch>'
