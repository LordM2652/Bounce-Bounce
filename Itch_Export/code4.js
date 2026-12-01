gdjs.EndingCode = {};
gdjs.EndingCode.localVariables = [];
gdjs.EndingCode.idToCallbackMap = new Map();
gdjs.EndingCode.GDLooneyObjects1= [];
gdjs.EndingCode.GDLooneyObjects2= [];
gdjs.EndingCode.GDTrampolineObjects1= [];
gdjs.EndingCode.GDTrampolineObjects2= [];
gdjs.EndingCode.GDGrapplingObjects1= [];
gdjs.EndingCode.GDGrapplingObjects2= [];
gdjs.EndingCode.GDBaloon_9595DogObjects1= [];
gdjs.EndingCode.GDBaloon_9595DogObjects2= [];
gdjs.EndingCode.GDW_9595PromptObjects1= [];
gdjs.EndingCode.GDW_9595PromptObjects2= [];
gdjs.EndingCode.GDHealthObjects1= [];
gdjs.EndingCode.GDHealthObjects2= [];
gdjs.EndingCode.GDNeedleObjects1= [];
gdjs.EndingCode.GDNeedleObjects2= [];
gdjs.EndingCode.GDWind_9595ProjectileObjects1= [];
gdjs.EndingCode.GDWind_9595ProjectileObjects2= [];
gdjs.EndingCode.GDBackgroundObjects1= [];
gdjs.EndingCode.GDBackgroundObjects2= [];
gdjs.EndingCode.GDGreen_9595BackgroundObjects1= [];
gdjs.EndingCode.GDGreen_9595BackgroundObjects2= [];
gdjs.EndingCode.GDCheck_9595PointObjects1= [];
gdjs.EndingCode.GDCheck_9595PointObjects2= [];
gdjs.EndingCode.GDGrass_9595BlockObjects1= [];
gdjs.EndingCode.GDGrass_9595BlockObjects2= [];
gdjs.EndingCode.GDDirtObjects1= [];
gdjs.EndingCode.GDDirtObjects2= [];
gdjs.EndingCode.GDGrass_9595FloorObjects1= [];
gdjs.EndingCode.GDGrass_9595FloorObjects2= [];
gdjs.EndingCode.GDPortalObjects1= [];
gdjs.EndingCode.GDPortalObjects2= [];
gdjs.EndingCode.GDDEATH_9595VOIDObjects1= [];
gdjs.EndingCode.GDDEATH_9595VOIDObjects2= [];
gdjs.EndingCode.GDRight_9595Camera_9595BoundsObjects1= [];
gdjs.EndingCode.GDRight_9595Camera_9595BoundsObjects2= [];
gdjs.EndingCode.GDTop_9595Camera_9595BoundsObjects1= [];
gdjs.EndingCode.GDTop_9595Camera_9595BoundsObjects2= [];
gdjs.EndingCode.GDBottom_9595Camera_9595BoundsObjects1= [];
gdjs.EndingCode.GDBottom_9595Camera_9595BoundsObjects2= [];
gdjs.EndingCode.GDLeft_9595Camera_9595BoundsObjects1= [];
gdjs.EndingCode.GDLeft_9595Camera_9595BoundsObjects2= [];
gdjs.EndingCode.GDFadeObjects1= [];
gdjs.EndingCode.GDFadeObjects2= [];
gdjs.EndingCode.GDYellow_9595BackgroundObjects1= [];
gdjs.EndingCode.GDYellow_9595BackgroundObjects2= [];
gdjs.EndingCode.GDGrapple_9595BlasterObjects1= [];
gdjs.EndingCode.GDGrapple_9595BlasterObjects2= [];
gdjs.EndingCode.GDStoneObjects1= [];
gdjs.EndingCode.GDStoneObjects2= [];
gdjs.EndingCode.GDWindy_9595DogObjects1= [];
gdjs.EndingCode.GDWindy_9595DogObjects2= [];
gdjs.EndingCode.GDWarning_9595Objects1= [];
gdjs.EndingCode.GDWarning_9595Objects2= [];
gdjs.EndingCode.GDRed_9595BackgroundObjects1= [];
gdjs.EndingCode.GDRed_9595BackgroundObjects2= [];
gdjs.EndingCode.GDBoss_9595Grapple_9595BlasterObjects1= [];
gdjs.EndingCode.GDBoss_9595Grapple_9595BlasterObjects2= [];
gdjs.EndingCode.GDBALLOON_9595MANObjects1= [];
gdjs.EndingCode.GDBALLOON_9595MANObjects2= [];
gdjs.EndingCode.GDFINAL_9595HEALTHObjects1= [];
gdjs.EndingCode.GDFINAL_9595HEALTHObjects2= [];
gdjs.EndingCode.GDBoss_9595CameraObjects1= [];
gdjs.EndingCode.GDBoss_9595CameraObjects2= [];
gdjs.EndingCode.GDCouchObjects1= [];
gdjs.EndingCode.GDCouchObjects2= [];
gdjs.EndingCode.GDIt_9595was_9595all_9595a_9595DreamObjects1= [];
gdjs.EndingCode.GDIt_9595was_9595all_9595a_9595DreamObjects2= [];
gdjs.EndingCode.GDCreditsObjects1= [];
gdjs.EndingCode.GDCreditsObjects2= [];
gdjs.EndingCode.GDExitObjects1= [];
gdjs.EndingCode.GDExitObjects2= [];


gdjs.EndingCode.asyncCallback10726604 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.EndingCode.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("Fade"), gdjs.EndingCode.GDFadeObjects2);

{for(var i = 0, len = gdjs.EndingCode.GDFadeObjects2.length ;i < len;++i) {
    gdjs.EndingCode.GDFadeObjects2[i].returnVariable(gdjs.EndingCode.GDFadeObjects2[i].getVariables().getFromIndex(0)).setBoolean(true);
}
}
gdjs.EndingCode.localVariables.length = 0;
}
gdjs.EndingCode.idToCallbackMap.set(10726604, gdjs.EndingCode.asyncCallback10726604);
gdjs.EndingCode.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.EndingCode.localVariables);
for (const obj of gdjs.EndingCode.GDFadeObjects1) asyncObjectsList.addObject("Fade", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(5), (runtimeScene) => (gdjs.EndingCode.asyncCallback10726604(runtimeScene, asyncObjectsList)), 10726604, asyncObjectsList);
}
}

}


};gdjs.EndingCode.asyncCallback13492804 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.EndingCode.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.EndingCode.GDExitObjects2);
{for(var i = 0, len = gdjs.EndingCode.GDExitObjects2.length ;i < len;++i) {
    gdjs.EndingCode.GDExitObjects2[i].hide(false);
}
}
gdjs.EndingCode.localVariables.length = 0;
}
gdjs.EndingCode.idToCallbackMap.set(13492804, gdjs.EndingCode.asyncCallback13492804);
gdjs.EndingCode.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.EndingCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(5), (runtimeScene) => (gdjs.EndingCode.asyncCallback13492804(runtimeScene, asyncObjectsList)), 13492804, asyncObjectsList);
}
}

}


};gdjs.EndingCode.mapOfGDgdjs_9546EndingCode_9546GDExitObjects1Objects = Hashtable.newFrom({"Exit": gdjs.EndingCode.GDExitObjects1});
gdjs.EndingCode.asyncCallback11634132 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.EndingCode.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Title Screen", false);
}
gdjs.EndingCode.localVariables.length = 0;
}
gdjs.EndingCode.idToCallbackMap.set(11634132, gdjs.EndingCode.asyncCallback11634132);
gdjs.EndingCode.eventsList2 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.EndingCode.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.EndingCode.asyncCallback11634132(runtimeScene, asyncObjectsList)), 11634132, asyncObjectsList);
}
}

}


};gdjs.EndingCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(45295148);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.EndingCode.GDCreditsObjects1);
{gdjs.evtTools.sound.playMusicOnChannel(runtimeScene, "Ascending Down - Jamoij.mp3", 1, false, 0, 1);
}
{for(var i = 0, len = gdjs.EndingCode.GDCreditsObjects1.length ;i < len;++i) {
    gdjs.EndingCode.GDCreditsObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.EndingCode.GDFadeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EndingCode.GDFadeObjects1.length;i<l;++i) {
    if ( gdjs.EndingCode.GDFadeObjects1[i].getVariableBoolean(gdjs.EndingCode.GDFadeObjects1[i].getVariables().getFromIndex(0), false, false) ) {
        isConditionTrue_0 = true;
        gdjs.EndingCode.GDFadeObjects1[k] = gdjs.EndingCode.GDFadeObjects1[i];
        ++k;
    }
}
gdjs.EndingCode.GDFadeObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EndingCode.GDFadeObjects1 */
{for(var i = 0, len = gdjs.EndingCode.GDFadeObjects1.length ;i < len;++i) {
    gdjs.EndingCode.GDFadeObjects1[i].getBehavior("Opacity").setOpacity(gdjs.EndingCode.GDFadeObjects1[i].getBehavior("Opacity").getOpacity() - (10));
}
}
{gdjs.evtTools.sound.fadeMusicVolume(runtimeScene, 1, 100, 0.5);
}

{ //Subevents
gdjs.EndingCode.eventsList0(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.EndingCode.GDFadeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EndingCode.GDFadeObjects1.length;i<l;++i) {
    if ( gdjs.EndingCode.GDFadeObjects1[i].getVariableBoolean(gdjs.EndingCode.GDFadeObjects1[i].getVariables().getFromIndex(0), true, false) ) {
        isConditionTrue_0 = true;
        gdjs.EndingCode.GDFadeObjects1[k] = gdjs.EndingCode.GDFadeObjects1[i];
        ++k;
    }
}
gdjs.EndingCode.GDFadeObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Credits"), gdjs.EndingCode.GDCreditsObjects1);
/* Reuse gdjs.EndingCode.GDFadeObjects1 */
{for(var i = 0, len = gdjs.EndingCode.GDFadeObjects1.length ;i < len;++i) {
    gdjs.EndingCode.GDFadeObjects1[i].getBehavior("Opacity").setOpacity(gdjs.EndingCode.GDFadeObjects1[i].getBehavior("Opacity").getOpacity() + (10));
}
}
{for(var i = 0, len = gdjs.EndingCode.GDCreditsObjects1.length ;i < len;++i) {
    gdjs.EndingCode.GDCreditsObjects1[i].getBehavior("Opacity").setOpacity(gdjs.EndingCode.GDCreditsObjects1[i].getBehavior("Opacity").getOpacity() + (5));
}
}

{ //Subevents
gdjs.EndingCode.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.EndingCode.GDExitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.EndingCode.mapOfGDgdjs_9546EndingCode_9546GDExitObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(45276892);
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.sound.playSound(runtimeScene, "Pop", false, 100, 1);
}

{ //Subevents
gdjs.EndingCode.eventsList2(runtimeScene);} //End of subevents
}

}


};

gdjs.EndingCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EndingCode.GDLooneyObjects1.length = 0;
gdjs.EndingCode.GDLooneyObjects2.length = 0;
gdjs.EndingCode.GDTrampolineObjects1.length = 0;
gdjs.EndingCode.GDTrampolineObjects2.length = 0;
gdjs.EndingCode.GDGrapplingObjects1.length = 0;
gdjs.EndingCode.GDGrapplingObjects2.length = 0;
gdjs.EndingCode.GDBaloon_9595DogObjects1.length = 0;
gdjs.EndingCode.GDBaloon_9595DogObjects2.length = 0;
gdjs.EndingCode.GDW_9595PromptObjects1.length = 0;
gdjs.EndingCode.GDW_9595PromptObjects2.length = 0;
gdjs.EndingCode.GDHealthObjects1.length = 0;
gdjs.EndingCode.GDHealthObjects2.length = 0;
gdjs.EndingCode.GDNeedleObjects1.length = 0;
gdjs.EndingCode.GDNeedleObjects2.length = 0;
gdjs.EndingCode.GDWind_9595ProjectileObjects1.length = 0;
gdjs.EndingCode.GDWind_9595ProjectileObjects2.length = 0;
gdjs.EndingCode.GDBackgroundObjects1.length = 0;
gdjs.EndingCode.GDBackgroundObjects2.length = 0;
gdjs.EndingCode.GDGreen_9595BackgroundObjects1.length = 0;
gdjs.EndingCode.GDGreen_9595BackgroundObjects2.length = 0;
gdjs.EndingCode.GDCheck_9595PointObjects1.length = 0;
gdjs.EndingCode.GDCheck_9595PointObjects2.length = 0;
gdjs.EndingCode.GDGrass_9595BlockObjects1.length = 0;
gdjs.EndingCode.GDGrass_9595BlockObjects2.length = 0;
gdjs.EndingCode.GDDirtObjects1.length = 0;
gdjs.EndingCode.GDDirtObjects2.length = 0;
gdjs.EndingCode.GDGrass_9595FloorObjects1.length = 0;
gdjs.EndingCode.GDGrass_9595FloorObjects2.length = 0;
gdjs.EndingCode.GDPortalObjects1.length = 0;
gdjs.EndingCode.GDPortalObjects2.length = 0;
gdjs.EndingCode.GDDEATH_9595VOIDObjects1.length = 0;
gdjs.EndingCode.GDDEATH_9595VOIDObjects2.length = 0;
gdjs.EndingCode.GDRight_9595Camera_9595BoundsObjects1.length = 0;
gdjs.EndingCode.GDRight_9595Camera_9595BoundsObjects2.length = 0;
gdjs.EndingCode.GDTop_9595Camera_9595BoundsObjects1.length = 0;
gdjs.EndingCode.GDTop_9595Camera_9595BoundsObjects2.length = 0;
gdjs.EndingCode.GDBottom_9595Camera_9595BoundsObjects1.length = 0;
gdjs.EndingCode.GDBottom_9595Camera_9595BoundsObjects2.length = 0;
gdjs.EndingCode.GDLeft_9595Camera_9595BoundsObjects1.length = 0;
gdjs.EndingCode.GDLeft_9595Camera_9595BoundsObjects2.length = 0;
gdjs.EndingCode.GDFadeObjects1.length = 0;
gdjs.EndingCode.GDFadeObjects2.length = 0;
gdjs.EndingCode.GDYellow_9595BackgroundObjects1.length = 0;
gdjs.EndingCode.GDYellow_9595BackgroundObjects2.length = 0;
gdjs.EndingCode.GDGrapple_9595BlasterObjects1.length = 0;
gdjs.EndingCode.GDGrapple_9595BlasterObjects2.length = 0;
gdjs.EndingCode.GDStoneObjects1.length = 0;
gdjs.EndingCode.GDStoneObjects2.length = 0;
gdjs.EndingCode.GDWindy_9595DogObjects1.length = 0;
gdjs.EndingCode.GDWindy_9595DogObjects2.length = 0;
gdjs.EndingCode.GDWarning_9595Objects1.length = 0;
gdjs.EndingCode.GDWarning_9595Objects2.length = 0;
gdjs.EndingCode.GDRed_9595BackgroundObjects1.length = 0;
gdjs.EndingCode.GDRed_9595BackgroundObjects2.length = 0;
gdjs.EndingCode.GDBoss_9595Grapple_9595BlasterObjects1.length = 0;
gdjs.EndingCode.GDBoss_9595Grapple_9595BlasterObjects2.length = 0;
gdjs.EndingCode.GDBALLOON_9595MANObjects1.length = 0;
gdjs.EndingCode.GDBALLOON_9595MANObjects2.length = 0;
gdjs.EndingCode.GDFINAL_9595HEALTHObjects1.length = 0;
gdjs.EndingCode.GDFINAL_9595HEALTHObjects2.length = 0;
gdjs.EndingCode.GDBoss_9595CameraObjects1.length = 0;
gdjs.EndingCode.GDBoss_9595CameraObjects2.length = 0;
gdjs.EndingCode.GDCouchObjects1.length = 0;
gdjs.EndingCode.GDCouchObjects2.length = 0;
gdjs.EndingCode.GDIt_9595was_9595all_9595a_9595DreamObjects1.length = 0;
gdjs.EndingCode.GDIt_9595was_9595all_9595a_9595DreamObjects2.length = 0;
gdjs.EndingCode.GDCreditsObjects1.length = 0;
gdjs.EndingCode.GDCreditsObjects2.length = 0;
gdjs.EndingCode.GDExitObjects1.length = 0;
gdjs.EndingCode.GDExitObjects2.length = 0;

gdjs.EndingCode.eventsList3(runtimeScene);
gdjs.EndingCode.GDLooneyObjects1.length = 0;
gdjs.EndingCode.GDLooneyObjects2.length = 0;
gdjs.EndingCode.GDTrampolineObjects1.length = 0;
gdjs.EndingCode.GDTrampolineObjects2.length = 0;
gdjs.EndingCode.GDGrapplingObjects1.length = 0;
gdjs.EndingCode.GDGrapplingObjects2.length = 0;
gdjs.EndingCode.GDBaloon_9595DogObjects1.length = 0;
gdjs.EndingCode.GDBaloon_9595DogObjects2.length = 0;
gdjs.EndingCode.GDW_9595PromptObjects1.length = 0;
gdjs.EndingCode.GDW_9595PromptObjects2.length = 0;
gdjs.EndingCode.GDHealthObjects1.length = 0;
gdjs.EndingCode.GDHealthObjects2.length = 0;
gdjs.EndingCode.GDNeedleObjects1.length = 0;
gdjs.EndingCode.GDNeedleObjects2.length = 0;
gdjs.EndingCode.GDWind_9595ProjectileObjects1.length = 0;
gdjs.EndingCode.GDWind_9595ProjectileObjects2.length = 0;
gdjs.EndingCode.GDBackgroundObjects1.length = 0;
gdjs.EndingCode.GDBackgroundObjects2.length = 0;
gdjs.EndingCode.GDGreen_9595BackgroundObjects1.length = 0;
gdjs.EndingCode.GDGreen_9595BackgroundObjects2.length = 0;
gdjs.EndingCode.GDCheck_9595PointObjects1.length = 0;
gdjs.EndingCode.GDCheck_9595PointObjects2.length = 0;
gdjs.EndingCode.GDGrass_9595BlockObjects1.length = 0;
gdjs.EndingCode.GDGrass_9595BlockObjects2.length = 0;
gdjs.EndingCode.GDDirtObjects1.length = 0;
gdjs.EndingCode.GDDirtObjects2.length = 0;
gdjs.EndingCode.GDGrass_9595FloorObjects1.length = 0;
gdjs.EndingCode.GDGrass_9595FloorObjects2.length = 0;
gdjs.EndingCode.GDPortalObjects1.length = 0;
gdjs.EndingCode.GDPortalObjects2.length = 0;
gdjs.EndingCode.GDDEATH_9595VOIDObjects1.length = 0;
gdjs.EndingCode.GDDEATH_9595VOIDObjects2.length = 0;
gdjs.EndingCode.GDRight_9595Camera_9595BoundsObjects1.length = 0;
gdjs.EndingCode.GDRight_9595Camera_9595BoundsObjects2.length = 0;
gdjs.EndingCode.GDTop_9595Camera_9595BoundsObjects1.length = 0;
gdjs.EndingCode.GDTop_9595Camera_9595BoundsObjects2.length = 0;
gdjs.EndingCode.GDBottom_9595Camera_9595BoundsObjects1.length = 0;
gdjs.EndingCode.GDBottom_9595Camera_9595BoundsObjects2.length = 0;
gdjs.EndingCode.GDLeft_9595Camera_9595BoundsObjects1.length = 0;
gdjs.EndingCode.GDLeft_9595Camera_9595BoundsObjects2.length = 0;
gdjs.EndingCode.GDFadeObjects1.length = 0;
gdjs.EndingCode.GDFadeObjects2.length = 0;
gdjs.EndingCode.GDYellow_9595BackgroundObjects1.length = 0;
gdjs.EndingCode.GDYellow_9595BackgroundObjects2.length = 0;
gdjs.EndingCode.GDGrapple_9595BlasterObjects1.length = 0;
gdjs.EndingCode.GDGrapple_9595BlasterObjects2.length = 0;
gdjs.EndingCode.GDStoneObjects1.length = 0;
gdjs.EndingCode.GDStoneObjects2.length = 0;
gdjs.EndingCode.GDWindy_9595DogObjects1.length = 0;
gdjs.EndingCode.GDWindy_9595DogObjects2.length = 0;
gdjs.EndingCode.GDWarning_9595Objects1.length = 0;
gdjs.EndingCode.GDWarning_9595Objects2.length = 0;
gdjs.EndingCode.GDRed_9595BackgroundObjects1.length = 0;
gdjs.EndingCode.GDRed_9595BackgroundObjects2.length = 0;
gdjs.EndingCode.GDBoss_9595Grapple_9595BlasterObjects1.length = 0;
gdjs.EndingCode.GDBoss_9595Grapple_9595BlasterObjects2.length = 0;
gdjs.EndingCode.GDBALLOON_9595MANObjects1.length = 0;
gdjs.EndingCode.GDBALLOON_9595MANObjects2.length = 0;
gdjs.EndingCode.GDFINAL_9595HEALTHObjects1.length = 0;
gdjs.EndingCode.GDFINAL_9595HEALTHObjects2.length = 0;
gdjs.EndingCode.GDBoss_9595CameraObjects1.length = 0;
gdjs.EndingCode.GDBoss_9595CameraObjects2.length = 0;
gdjs.EndingCode.GDCouchObjects1.length = 0;
gdjs.EndingCode.GDCouchObjects2.length = 0;
gdjs.EndingCode.GDIt_9595was_9595all_9595a_9595DreamObjects1.length = 0;
gdjs.EndingCode.GDIt_9595was_9595all_9595a_9595DreamObjects2.length = 0;
gdjs.EndingCode.GDCreditsObjects1.length = 0;
gdjs.EndingCode.GDCreditsObjects2.length = 0;
gdjs.EndingCode.GDExitObjects1.length = 0;
gdjs.EndingCode.GDExitObjects2.length = 0;


return;

}

gdjs['EndingCode'] = gdjs.EndingCode;
