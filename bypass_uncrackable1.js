Java.perform(function() {

    // Hook 1 — Bloquer System.exit() pour empecher l'app de se fermer
    var System = Java.use('java.lang.System');
    System.exit.implementation = function(code) {
        console.log('[+] System.exit(' + code + ') blocked!');
    };

    // Hook 2 — Bloquer la detection root dans RootDetection
    var RootDetection = Java.use('sg.vantagepoint.a.c');
    RootDetection.a.implementation = function() {
        console.log('[+] RootDetection.a() -> false');
        return false;
    };
    RootDetection.b.implementation = function() {
        console.log('[+] RootDetection.b() -> false');
        return false;
    };
    RootDetection.c.implementation = function() {
        console.log('[+] RootDetection.c() -> false');
        return false;
    };

    console.log('[+] UnCrackable1 bypass installed!');
});
