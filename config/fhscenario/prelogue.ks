*awakening
@speed v=2
@showTitle t="Chapter 1 Act 1" st="Crashed in the frozen planet"
@delay t=60
@getCookie k=preloguePlayed
@requestCookie
@eval exp="returning = global.client.preloguePlayed || 0"

@if exp="returning"
@hudDialog show=1
@displayTip id="scenario_tip"
@nowait
Watch the prologue? Press \[T\] to open chat and click an option.[r]
[link l=*beginprelogue]&eWatch&r[endlink][r]
[link l=*intitle]&eSkip&r[endlink]
@endnowait
@wa
@endif

*beginprelogue
@er
@setCookie k="preloguePlayed" exp="1"
@sendCookie
@fullScreenDialog show=1
@mobEffect e="frostedheart:insulation" a=0 t=3600 hide=1
@stopbgm
Ouch, Ouch, where am I? What am I doing? [l][er]
This is ... shuttle cabin. I am ...[delay t=20]I am ...[l][er]

@save name=orbit
@fullScreenDialog show=1
@startLayer
@FillRect n=bg clr=0xFFFFFFFF z=-999
@showLayer t=20 trans=fadein
@wr
@bgm n="frostedheart:the_fall_of_arcana"
@wtr

@startLayer
@TextLayer n=tl text="&0I am...&r" resize=72 x=916 y=540
@showLayer t=20 trans=fadein

@wtr
@speed v=1.7
@startLayer
@freeLayer n=tl
@showLayer t=20 trans=fadeout
@wtr

@startLayer
@FillRect n=bg clr=0xFF000000 z=-999
@ImageLayer n=layer1 s=twr_scenario:1.jpg
@showLayer t=20 trans=fadein
@wtr
Since I could remember, the Earth is white. [l]
@startLayer
@freeLayer n=layer1
@showLayer t=20 trans=fadeout
@wtr
@er
@startLayer
@ImageLayer n=layer1 s=twr_scenario:2.jpg
@showLayer t=20 trans=fadein
@wr

I live in Columbiat along with a million of others. [l]It prides as the largest among all. A self-sustaining space settlement orbiting the once-blue planet.[l][delay t=40]
@wtr
@startLayer
@ImageLayer n=layer1 s=twr_scenario:3.jpg
@FillRect n=overlay clr=0xFF000000 w=1024 x=1024
@showLayer t=60 trans=overdown
@wr
@er
It was meant to be an ark, but it never lasts.[l]
@startLayer
@freeLayer n=overlay
@showLayer t=60 trans=overup
@wr
It became a paradise for the few, floating above the frozen hell underneath, where billions were left to fade.[l][delay t=40]
@startLayer
@ImageLayer n=layer1 s=twr_scenario:4.jpg
@showLayer t=40 trans=left
@wr
@er
Memory fades too. People, the New Generation, started to forget the Apocalypse that froze everything. The bill has passed[l] - no support is going to Earth people again.[l]
@startLayer
@freeLayer n=layer1
@showLayer t=20 trans=fadeout
@wtr
@er
@startLayer
@ImageLayer n=layer1 s=twr_scenario:5.jpg
@FillRect n=overlay1 clr=0xFF000000 w=578
@FillRect n=overlay2 clr=0xFF000000 w=734 x=1314
@showLayer t=40 trans=fadein
@wr

No, it’s too cruel for me.[l]
@wtr
@startLayer
@freeLayer n=overlay1
@showLayer t=40 trans=overdown
@wr
All my loved ones were taken by the frost.[l]
@startLayer
@freeLayer n=overlay2
@showLayer t=40 trans=overup
@wr
Thousands of others lived with same sorrow.[l]
@startLayer
@freeLayer n=layer1
@FillRect n=bg clr=0xFF000000 z=-999
@showLayer t=40 trans=overright
@wr
@er
@wtr
@startLayer
@TextLayer n=tl text="And I know," resize=18 y=567 x=688 clr=0xFFFFFFFF
@showLayer t=20 trans=fadein
@wtr
@delay t=20
@startLayer
@TextLayer n=tl text="And I know, there is still a hope, " resize=18 y=567 x=688 clr=0xFFFFFFFF
@showLayer t=20 trans=fadein
@wtr
@delay t=20
@startLayer
@TextLayer n=tl text="And I know, there is still a hope, a faint hope." resize=18 y=567 x=688 clr=0xFFFFFFFF
@showLayer t=20 trans=fadein
@wtr
@delay t=40

@startLayer
@freeLayer n=tl
@showLayer t=20 trans=fadeout
@wtr
*midhalf
@fullScreenDialog show=1
@speed v=1.7
@startLayer
@ImageLayer n=layer1 s=twr_scenario:6.jpg
@showLayer t=80 trans=overup
@wr
Twenty years ago, the bravest of humanity led an expedition of no return into the crust of Earth. Their leader was my mother, whom I never said goodbye to.[l]
@startLayer
@ImageLayer n=layer1 s=twr_scenario:7.jpg
@FillRect n=overlay1 clr=0xFF000000 w=566
@FillRect n=overlay2 clr=0xFF000000 x=1312 w=736
@FillRect n=overlay3 clr=0xFF000000 x=566 w=746
@showLayer t=20 trans=overdown
@wr
@er
“Solve the crisis.[l]
@wtr
@startLayer
@freeLayer n=overlay1
@showLayer t=20 trans=fadeout
@wr
Unveil its roots.”[l]
@wtr
@startLayer
@freeLayer n=overlay2
@showLayer t=20 trans=fadeout
@wr
They left with a sorrow ambition,[l]
@wtr
@startLayer
@freeLayer n=overlay3
@showLayer t=20 trans=fadeout
@wr
but only left us with prolonged despair.[l]
@wtr

@startLayer
@ImageLayer n=layer1 s=twr_scenario:8.jpg
@FillRect n=overlay1 clr=0xFF000000       y=572 w=964  h=580
@FillRect n=overlay2 clr=0xFF000000 x=964 y=572 w=1084 h=580
@FillRect n=overlay3 clr=0xFF000000 x=964 w=1084 h=572
@showLayer t=40 trans=overright
@wr
@er
I don’t trust miracles, as I grow up as a scientist.[l]
@wtr
@startLayer
@freeLayer n=overlay1
@showLayer t=20 trans=fadeout
@wr
But it happened: encoded in regional atmospheric temperature fluctuation, [l]
@wtr
@startLayer
@freeLayer n=overlay2
@showLayer t=20 trans=fadeout
@wr
morse code, ASCII characters.[l]
@wtr
@startLayer
@freeLayer n=overlay3
@showLayer t=20 trans=fadeout
@wr
It was a simple word — my nickname — that only two people in the world knows.[l]
@wtr
*half
@fullScreenDialog show=1
@speed v=1.7
@startLayer
@ImageLayer n=layer1 s=twr_scenario:9.jpg
@showLayer t=60 trans=overup
@wr
@er
I know it is her calling me… I’ve been waiting for twenty years.[l]
@wr
The anomaly was above the Yellowstone, now a dangerous frost land above an ever-active volcano.[l]
@startLayer
@ImageLayer n=layer1 s=twr_scenario:10.jpg
@showLayer t=60 trans=right
@wr
@er
A miracle that was my fantasy — that was their narrative. Thus I embark on a lone journey, with a few who believed in me, or hope.[l]
@startLayer
@ImageLayer n=layer1 s=twr_scenario:11.jpg
@showLayer t=40 trans=up
@wr
@er
“CS Frosted Heart” — the shuttle we onboard. But our hearts were never frozen — our hearts were burning as coal.[l]
@startLayer
@freeLayer n=layer1
@showLayer t=40 trans=fadeout
@wr
@er
@wtr

*intitle
@er
@fullScreenDialog show=1
@startLayer
@FillRect n=bg clr=0xFF000000 z=-999
@ImageLayer n=layer1 s=twr_scenario:twr_logo_title.png x=512 y=200 w=1024 h=256
@ImageLayer n=layer2 s=twr_scenario:teammoeg_logo.png x=702 y=700 w=512 h=128
@TextLayer n=tl text="Presents." resize=36 y=748 x=1122
@showLayer t=40 trans=fadein
@wtr
@delay t=120
@startLayer
@freeLayer n=layer1
@freeLayer n=layer2
@freeLayer n=tl
@showLayer t=40 trans=fadeout
@wtr
@delay t=60
@fullScreenDialog show=0
@stopbgm
@speed v=2
@end

*diagnostics
@hudDialog show=1
@delay t=20
[NoWait] :[EndNoWait]Finally you are awake.@p
[NoWait]Me: [EndNoWait]Who? @p
[NoWait] :[EndNoWait]I'm your Integrated Intelligent Assistant, also as IIA. Crash detected, perform crashed checklist? @p
[NoWait]Me :[EndNoWait]Perform.@p
*chk
@hudDialog show=1
[NoWait]IIA :[EndNoWait]Thrusters :[delay t=20][NoWait]&cNo response. &r[EndNoWait]Navigation :[delay t=20][NoWait]&cNo response. &r[EndNoWait]
Reactors :[delay t=20][NoWait]&cNo response. &r[EndNoWait]Radio :[delay t=20][NoWait]&cNo response. &r[EndNoWait]Radar :[delay t=20][NoWait]&eBasically functional. &r[EndNoWait].@p
[link l=*sel1]&eClick to Perform again[endlink][r]
[link l=*sel2]&cClick to Abandon ship[endlink]
@displayTip id="scenario_tip_2"
@wa
*sel1
@hudDialog show=1
@p
[NoWait]IIA :[EndNoWait]Reinitiating crashed checklist...@p
@jump l=*chk
*sel2
@hudDialog show=1
@p
[NoWait]Me :[EndNoWait]Well, we have to abandon ship, before that, let's take down the intact radar. Hopefully it can provide us a basic weather forecast. [l]Ok, let's turn it on. [l][completeResearchResult id=the_winter_rescue:radar_forecast]@p
[NoWait]Me :[EndNoWait]Weather forecast is now available, seems a snowstorm is approaching, what should we do? @p
[NoWait]IIA :[EndNoWait]Suggest: seek for rescue.@p
[NoWait]Me :[EndNoWait]No one could save us, we have to save ourselves@p
*demotemperature
@hudDialog show=1
[NoWait]IIA :[EndNoWait]Then we need to find shelter before the blizzard hits. Look at the top of the screen. The current air temperature is on the left, with the day number beside it.@p
[NoWait]IIA :[EndNoWait]The five-day forecast is on the right. Check when the storm is due before you set out.@p
[NoWait]Me :[EndNoWait]Can this suit still keep me warm out there?@p
[NoWait]IIA :[EndNoWait]Watch the orb at the bottom of the screen. It shows how cold it feels. Warmer clothing raises that temperature even when the air temperature stays the same.@p
*cla
@er
@hudDialog show=0
@end

*supplies
@hudDialog show=1
[NoWait]Me：[EndNoWait]Before I leave, I should check out resources and tools I have.[l]
@r
（Checking out the ship...）
@delay t=40
@r
（Press \[O\] to open the Journal. Select Crash Landing and click Claim rewards to collect your supplies.）
@p

@mobEffect e="frostedheart:insulation" a=0 t=6000 hide=1
@save name=packed
@hudDialog show=1
@if exp="returning"
（Skip the equipment tutorial?）[r]
[link l=ending]&eSkip, I am a Pro.&r[endlink][r]
[link l=heat_tutorial]&eProceed, I am new. (Highly recommended!)&r[endlink][r]
@wa
@endif

@label name=heat_tutorial
@hudDialog show=1
@p
[NoWait]Me：[EndNoWait]Spacesuit is severely broken, but the battery can still keep me warm for five minutes.[l]
@r
（Press \[E\] to open your inventory. Insulation protects you from extreme temperatures for five minutes.）
@r
[link l=water_tutorial]&eUnderstood, click to continue check resources.&r[endlink]@wa

@label name=water_tutorial
@hudDialog show=1
@p
[NoWait]Me：[EndNoWait]Water bottle is also found. Clean water inside. But what about later?[l]
@r
（The blue half on the right of the temperature orb shows your hydration level.）
@r
（Sneak-R-Click a water source to drink unclean water, but you may get poisoned.）
@r
[link l=nutrition_tutorial]&eUnderstood, click to continue check resources.&r[endlink]@wa

@label name=nutrition_tutorial
@hudDialog show=1
@p
[NoWait]Me：[EndNoWait]Military Rations from Columbiat aren't best, but can keep me healthy for some time.[l]
@r
（Press \[E\] to open Inventory, move the mouse over a food, and press \[N\] to view its nutrition.）
@r
@displayTip id="wheel_menu"
（Press \[R\] to open Radial Menu, select Health Info to check Nutrition Level.）
@r
（When kept in a healthy range, you can prevent disease and gain buffs.）
@r
[link l=clothing_tutorial]&eCheck clothing&r[endlink]@wa

@label name=clothing_tutorial
@hudDialog show=1
@p
[NoWait]Me：[EndNoWait]This pair of Rabbit Fur Gloves are the gift from my best friend before I leave.[l]
@r
（Press \[R\] to open Radial Menu, select View Clothing, and place Rabbit Fur Gloves on both hands.）
@r
[link l=clothing_properties]&eView clothing properties&r[endlink]@wa

@label name=clothing_properties
@hudDialog show=1
@p
(On every body part, outer clothes weigh more on Fluid Resistance, better when encountering Water or Wind.)@p
@r
(On contrary, inner clothes weigh more on Insulation. You should design your outfit based on different properties.)@p
@r
[link l=tools_tutorial]&eUnderstood, click to continue check resources.&r[endlink]@wa

@label name=tools_tutorial
@hudDialog show=1
@p
[NoWait]Me：[EndNoWait]This piece of Fire Shovel has been in the corner for a while. Time to take it.[l]
@r
[NoWait]Me：[EndNoWait]Here are also few Magnesium Nuggets, useful for making a fire.[l]
@r
（Shovels can uncover Besnowed Twigs and Debris.）
@r
（Magnesium Nuggets can assist Flints to make a fire.）
@r
[link l=ending]&eEnter the Frostland.&r[endlink]@wa

@label name=ending
@er
@hudDialog show=0
@end

*departure
@hudDialog show=1
@showTitle t="Chapter 1 Act 1" st="Completed"
I push the hatch open.[r]Press O for the Journal. Unclaimed supplies stay under Crash Landing. Open a linked quest to see what your team needs.[l]
@er
@hudDialog show=0
@displayTip id="sensible_temperature"
@flag name=twr_landed
@end
