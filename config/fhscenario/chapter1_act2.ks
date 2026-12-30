*briefing
@hudDialog show=1
@showTitle t="{scenario.twr.act}" st="{scenario.twr.survival}"
@delay t=60
{scenario.twr.vote}[r]
[link l=guided]&e{scenario.twr.guided}&r[endlink][r]
[link l=manual]&e{scenario.twr.manual}&r[endlink]
@wc id=survival_guide

@label name=manual
@eval exp="personal.flags.twr_guided = 0"
@er
@hudDialog show=1
{scenario.twr.book}[l]
@er
@hudDialog show=0
@end

@label name=guided
@er
@hudDialog show=1
{quest.twr.56E5FD2809882B5F.description.1}[p]
{scenario.twr.journal}[l]
@er
@hudDialog show=0
@eval exp="personal.flags.twr_guided = 1"
@end next=$complete

*salvage
@hudDialog show=1
{quest.twr.32E5D942F1FE8645.description.1}[l]
@er
@hudDialog show=0
@end

*knife
@hudDialog show=1
{quest.twr.14D7D98FC5264B03.description.1}[l]
@er
@hudDialog show=0
@end

*tinder
@hudDialog show=1
{quest.twr.1233EF3CDF5E33F8.description.1}[l]
@er
@hudDialog show=0
@end

*drying
@hudDialog show=1
{quest.twr.1D7F2824DAF3BB7B.description.1}[l]
@er
@hudDialog show=0
@end

*rope
@hudDialog show=1
{quest.twr.4B6FFA5A9140019F.description.1}[l]
@er
@hudDialog show=0
@end

*axe
@hudDialog show=1
{quest.twr.6B7D4F59C921C1FC.description.1}[l]
@er
@hudDialog show=0
@end

*ignition
@hudDialog show=1
{quest.twr.3B7B7A0BC0CF3CE0.description.1}[p]
{quest.twr.3B7B7A0BC0CF3CE0.description.2}[l]
@er
@hudDialog show=0
@end

*campfire
@hudDialog show=1
{quest.twr.20E34B234337C28A.description.1}[l]
@er
@hudDialog show=0
@end

*pickaxe
@hudDialog show=1
{quest.twr.45E2EF843333B846.description.1}[l]
@er
@hudDialog show=0
@end

*cobblestone
@hudDialog show=1
{quest.twr.1837531DB19C9023.description.1}[l]
@er
@hudDialog show=0
@end

*stone
@hudDialog show=1
{quest.twr.4BD8236FEEBD7D3A.description.1}[p]
{quest.twr.4BD8236FEEBD7D3A.description.2}[l]
@er
@hudDialog show=0
@end

*stump
@hudDialog show=1
{quest.twr.7E3F0C805E2BBB9F.description.1}[l]
@er
@hudDialog show=0
@end

*planks
@hudDialog show=1
{quest.twr.19603323EAAFF726.description.1}[l]
@er
@hudDialog show=0
@end

*crafting
@hudDialog show=1
{quest.twr.03A553EBD453466A.description.1}[l]
@er
@hudDialog show=0
@end

*ending
@hudDialog show=1
{scenario.twr.ending}[p]
{scenario.twr.next}[l]
@er
@hudDialog show=0
@showTitle t="{scenario.twr.act}" st="{scenario.twr.done}"
@end
