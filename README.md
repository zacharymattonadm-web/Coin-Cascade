# Pocket Arcade

Thirteen phone games behind one start screen.

| File | Game |
|---|---|
| `index.html` | Start screen that opens the games |
| `flush.html` | Flush Rush: launch a runaway toilet |
| `heist.html` | Trash Heist: raccoon backyard heists |
| `doodoo.html` | Deep Doo-Doo: sewer submarine dives |
| `siege.html` | Siege Snack: food catapult sieges |
| `auction.html` | Lot Sharks: storage unit auctions |
| `rust.html` | Rust Rescue: restore old cars |
| `hook.html` | Deep Hook: fishing |
| `dig.html` | Dig Down: mining |
| `goalie.html` | Backyard Goalie: hockey |
| `timber.html` | Sawdust Empire: slice logs, build a timber empire |
| `critters.html` | Goo Zoo: merge critters |
| `planet.html` | Planet Popper: planet clicker |
| `coin.html` | Coin Cascade: coin factory |
| `sunset.html` | Sunset Drift: 3D drifting |
| `raptor.html` | Raptor Alley: cartoon dinosaur shooter |
| `glitch.html` | Glitch Brawl: cartoon brawler with 25 weapons |
| `avalanche.html` | Avalanche Run: 3D snowmobile downhill |
| `sniper.html` | Rooftop Sniper: missions, defend, trick shots |
| `spellstorm.html` | Spellstorm: 3D magic sandbox |

Each game file also works alone, with nothing else needed.

## Put it on GitHub Pages

1. Make a new public repository, for example `pocket-arcade`.
2. Tap **Add file > Upload files**, pick every file from this folder, then **Commit changes**.
3. Go to **Settings > Pages**, choose the **main** branch and **/ (root)**, then **Save**.
4. After a minute or two the link shows at the top of that page.

Progress saves in the browser on each device. To move it, open a game's menu and use **Move my save**.

## Ads

Every reward button (all games except Spellstorm) calls `rewardSpot(done)`. Right now it gives the reward for free. Put the ad call there and run `done()` once the ad has been watched.

Fonts: Lilita One, Nunito, Fredoka and Russo One (SIL Open Font License), built into the files. Sunset Heat and Spellstorm load their own title fonts from jsDelivr.
