const fs = require('fs');

const rnUnityPath = './node_modules/@azesmway/react-native-unity/android/src/main/java/com/azesmwayreactnativeunity/ReactNativeUnity.java';
let rnUnity = fs.readFileSync(rnUnityPath, 'utf8');

rnUnity = rnUnity.replace(/import com.unity3d.player.UnityPlayer;/g, 'import com.unity3d.player.UnityPlayer;\nimport com.unity3d.player.UnityPlayerForActivityOrService;');
rnUnity = rnUnity.replace(/private static UnityPlayer unityPlayer;/g, 'private static UnityPlayerForActivityOrService unityPlayer;');
rnUnity = rnUnity.replace(/public static UnityPlayer getPlayer/g, 'public static UnityPlayerForActivityOrService getPlayer');
rnUnity = rnUnity.replace(/unityPlayer = new UnityPlayer\(/g, 'unityPlayer = new UnityPlayerForActivityOrService(');
rnUnity = rnUnity.replace(/unityPlayer\.requestFocus\(\)/g, 'unityPlayer.getFrameLayout().requestFocus()');
rnUnity = rnUnity.replace(/unityPlayer\.getParent\(\)/g, 'unityPlayer.getFrameLayout().getParent()');
rnUnity = rnUnity.replace(/endViewTransition\(unityPlayer\)/g, 'endViewTransition(unityPlayer.getFrameLayout())');
rnUnity = rnUnity.replace(/removeView\(unityPlayer\)/g, 'removeView(unityPlayer.getFrameLayout())');
rnUnity = rnUnity.replace(/unityPlayer\.setZ\(/g, 'unityPlayer.getFrameLayout().setZ(');
rnUnity = rnUnity.replace(/addContentView\(unityPlayer,/g, 'addContentView(unityPlayer.getFrameLayout(),');
rnUnity = rnUnity.replace(/addView\(unityPlayer,/g, 'addView(unityPlayer.getFrameLayout(),');
rnUnity = rnUnity.replace(/unityPlayer\.getContext\(\)/g, 'unityPlayer.getFrameLayout().getContext()');
fs.writeFileSync(rnUnityPath, rnUnity);

const viewPath = './node_modules/@azesmway/react-native-unity/android/src/main/java/com/azesmwayreactnativeunity/ReactNativeUnityView.java';
let view = fs.readFileSync(viewPath, 'utf8');
view = view.replace(/import com.unity3d.player.UnityPlayer;/g, 'import com.unity3d.player.UnityPlayer;\nimport com.unity3d.player.UnityPlayerForActivityOrService;');
view = view.replace(/private UnityPlayer view;/g, 'private UnityPlayerForActivityOrService view;');
view = view.replace(/setUnityPlayer\(UnityPlayer/g, 'setUnityPlayer(UnityPlayerForActivityOrService');
view = view.replace(/view\.requestFocus\(\)/g, 'view.getFrameLayout().requestFocus()');
fs.writeFileSync(viewPath, view);

const viewManagerPath = './node_modules/@azesmway/react-native-unity/android/src/main/java/com/azesmwayreactnativeunity/ReactNativeUnityViewManager.java';
let viewManager = fs.readFileSync(viewManagerPath, 'utf8');
viewManager = viewManager.replace(/import com.unity3d.player.UnityPlayer;/g, 'import com.unity3d.player.UnityPlayer;\nimport com.unity3d.player.UnityPlayerForActivityOrService;');
viewManager = viewManager.replace(/getPlayer\(\)\.quit\(\)/g, 'getPlayer().destroy()'); // change quit to destroy
fs.writeFileSync(viewManagerPath, viewManager);

console.log("Patched!");
