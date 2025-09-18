#!/bin/bash

echo "🚀 Pushing Pho-Finder to GitHub..."
echo "Repository: https://github.com/imor-mor/phofinder"
echo ""
echo "You will be prompted for:"
echo "  Username: imor-mor"
echo "  Password: [YOUR GITHUB PERSONAL ACCESS TOKEN]"
echo ""

cd /Users/imor/Pho-Finder
git push origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Your code is now on GitHub at:"
    echo "   https://github.com/imor-mor/phofinder"
else
    echo ""
    echo "❌ Push failed. Make sure you:"
    echo "   1. Have forked https://github.com/kevinspiff/phofinder"
    echo "   2. Are using the correct personal access token"
fi
