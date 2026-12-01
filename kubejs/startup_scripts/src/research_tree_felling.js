// The pack's TreeChop build posts FinishChopEvent with the felling outcome.
function registerTreeFellingIdea() {
    if (!Platform.isLoaded('treechop')) return
    const acquisition = Java.loadClass('com.teammoeg.frostedresearch.knowledge.IdeaAcquisitionService')
    const emptySubject = Java.loadClass('java.util.Optional').empty()
    ForgeEvents.onEvent('ht.treechop.api.ChopEvent$FinishChopEvent', event => {
        if (event.getFelled()) acquisition.emit(event.getPlayer(), 'frostedheart:tree_felled', emptySubject)
    })
}

registerTreeFellingIdea()
