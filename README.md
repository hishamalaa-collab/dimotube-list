# dimotube-list

The show list DimoTube reads once a day (when the parent switch "Online list" is on).

- Edit `channels.json` on github.com (pencil icon), from the phone too. Every save is kept in the history and can be undone.
- A format check runs on every save (the "Format check" action). A red cross means the box will **ignore** that version and keep its previous list: nothing is emptied.
- The box only takes sources that are `verified: true` with a real `channelId`. To add a show, ask a code session to vet it first (`tools/source-check` in the code folder).
- To block a single video from the phone, add its ID to `blocked_video_ids`.
- The file holds no secrets: only public channel and playlist IDs.
