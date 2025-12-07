gdjs._52376_51020_54868_47732Code = {};
gdjs._52376_51020_54868_47732Code.localVariables = [];
gdjs._52376_51020_54868_47732Code.idToCallbackMap = new Map();
gdjs._52376_51020_54868_47732Code.GD_9549900_9554644_9595_9547196_9544256Objects1= [];
gdjs._52376_51020_54868_47732Code.GD_9549900_9554644_9595_9547196_9544256Objects2= [];
gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects1= [];
gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects2= [];
gdjs._52376_51020_54868_47732Code.GDNewTextObjects1= [];
gdjs._52376_51020_54868_47732Code.GDNewTextObjects2= [];
gdjs._52376_51020_54868_47732Code.GDgoObjects1= [];
gdjs._52376_51020_54868_47732Code.GDgoObjects2= [];


gdjs._52376_51020_54868_47732Code.mapOfGDgdjs_9546_959552376_959551020_959554868_959547732Code_9546GDgoObjects1Objects = Hashtable.newFrom({"go": gdjs._52376_51020_54868_47732Code.GDgoObjects1});
gdjs._52376_51020_54868_47732Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("go"), gdjs._52376_51020_54868_47732Code.GDgoObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs._52376_51020_54868_47732Code.mapOfGDgdjs_9546_959552376_959551020_959554868_959547732Code_9546GDgoObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "심해바다씬", false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("배경"), gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects1);
{for(var i = 0, len = gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects1.length ;i < len;++i) {
    gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects1[i].getBehavior("Resizable").setSize(3840, 2160);
}
}
}

}


{


let isConditionTrue_0 = false;
{
{/* Unknown object - skipped. */}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
{/* Unknown object - skipped. */}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
{/* Unknown object - skipped. */}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
{/* Unknown object - skipped. */}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
/* Unknown object - skipped. */if (isConditionTrue_0) {
{/* Unknown object - skipped. */}
}

}


};

gdjs._52376_51020_54868_47732Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs._52376_51020_54868_47732Code.GD_9549900_9554644_9595_9547196_9544256Objects1.length = 0;
gdjs._52376_51020_54868_47732Code.GD_9549900_9554644_9595_9547196_9544256Objects2.length = 0;
gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects1.length = 0;
gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects2.length = 0;
gdjs._52376_51020_54868_47732Code.GDNewTextObjects1.length = 0;
gdjs._52376_51020_54868_47732Code.GDNewTextObjects2.length = 0;
gdjs._52376_51020_54868_47732Code.GDgoObjects1.length = 0;
gdjs._52376_51020_54868_47732Code.GDgoObjects2.length = 0;

gdjs._52376_51020_54868_47732Code.eventsList0(runtimeScene);
gdjs._52376_51020_54868_47732Code.GD_9549900_9554644_9595_9547196_9544256Objects1.length = 0;
gdjs._52376_51020_54868_47732Code.GD_9549900_9554644_9595_9547196_9544256Objects2.length = 0;
gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects1.length = 0;
gdjs._52376_51020_54868_47732Code.GD_9548176_9544221Objects2.length = 0;
gdjs._52376_51020_54868_47732Code.GDNewTextObjects1.length = 0;
gdjs._52376_51020_54868_47732Code.GDNewTextObjects2.length = 0;
gdjs._52376_51020_54868_47732Code.GDgoObjects1.length = 0;
gdjs._52376_51020_54868_47732Code.GDgoObjects2.length = 0;


return;

}

gdjs['_52376_51020_54868_47732Code'] = gdjs._52376_51020_54868_47732Code;
