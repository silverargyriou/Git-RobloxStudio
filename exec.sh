#!/bin/bash

ACTION="$1"
TARGET="$2"

case $ACTION in
    init)
        echo "Project Name (input)"
        read name
        echo "Project name is '$name'"
esac

# Input yield to not immidiately close window
read output
