#!/bin/bash
# Parnassum: sposta le incisioni sul disco Seagate, finisce lo scaricamento e le copia su Google Drive. Gira da solo.
LOG=/mnt/seagate4tb/parnassum-audio.log
pkill -f scarica-commons.py; sleep 3
if [ ! -L ~/parnassum-audio ]; then
  mkdir -p /mnt/seagate4tb/parnassum-audio
  [ -d ~/parnassum-audio ] && cp -a ~/parnassum-audio/. /mnt/seagate4tb/parnassum-audio/ && rm -rf ~/parnassum-audio
  ln -s /mnt/seagate4tb/parnassum-audio ~/parnassum-audio
fi
cd ~ && [ -f scarica-commons.py ] || curl -sLO https://kdsxxx-bot.github.io/strumenti/scarica-commons.py
nohup bash -c '
  python3 ~/scarica-commons.py
  R=$(rclone listremotes --long | awk "\$2==\"drive\"{print \$1; exit}")
  [ -z "$R" ] && R=$(rclone listremotes | head -1)
  echo "Copio su Drive in ${R}parnassum-audio"
  rclone copy -L /mnt/seagate4tb/parnassum-audio "${R}parnassum-audio" && echo "TUTTO FATTO"
' > "$LOG" 2>&1 &
disown
echo "Partito. Puoi chiudere il terminale. Diario: $LOG"
