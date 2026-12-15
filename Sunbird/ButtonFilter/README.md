# Button Filter

Hides individual buttons in Discord's native client (Phoenix) completely, without leaving gaps. Every button has its own switch in the plugin settings. Desktop only.

| Category | Buttons |
|---|---|
| Top Bar | Back, Forward, Inbox, Bug Reporter, DevTools |
| Server List | Discover, Add a Server |
| Channel List | Invite to Server, Server Boost Badge, Boost Goal, Create Invite, Edit Channel and Open Chat (on channel hover) |
| Direct Messages List | Nitro Home, Shop, Quests |
| Game Panel | Stream Game |
| User Panel | Mute, Deafen, the option arrows next to them, User Settings |
| Channel Header | Threads, Notification Settings, Pinned Messages, Member List, DM call buttons, Show Chat (voice channels) |
| Chat Bar | Upload a File, Send a Gift, GIF, Sticker, Emoji, Apps |
| Messages | Add Reaction (next to reactions) |
| Profiles and Account Menu | Shop (profiles), Orbs, Clips |
| Custom Element IDs | Any other element, by its ID from the Elements tab in Sunbird's DevTools |

When Mute and its options arrow (or Deafen and its arrow) are both hidden, their group is hidden as well.

## Notes

- Most buttons are hidden with element rules, which Sunbird shows as a theme. While a `.theme.css` theme is selected, only Nitro Home, Shop, Quests, the DM call buttons and Send a Gift can be hidden.
- Element rules work on Windows and Linux (x86-64) and on macOS with Apple silicon.
- **Start Voice/Video Call (DMs)** hides both call buttons, because Discord draws them as one item.
