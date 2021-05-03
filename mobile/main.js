
// This function is called each time the view is loaded
function init() {
    if (user) {
        populateSortAttrs();
        setCurrentJob();
    }
}

function goContinue() {
    if (!user) {
        return dialog("Alert", "Your user has not been validated yet. Please restart the application");
    }
    if (!view.current_job) {
        return link.inbox();
    }
    if (view.current_job.status == 4) { // Completed
        return dialog("Complete", "Your current job has already been completed");
    } else {
        return link.jobContinue(view.current_job);
    }
}

function goInbox() {
    if (!user) {
        return dialog("Alert", "Your user has not been validated yet. Please restart the application");
    }
    populateSortAttrs();
    return link.inbox();
}

function goOutbox() {
    if (!user) {
        return dialog("Alert", "Your user has not been validated yet. Please restart the application");
    }
    populateSortAttrs();
    return link.outbox();
}

function redirectToContinue() {
    setCurrentJob();
    if (user.changed_current == 1) { // Assigned new Current Job
        user.changed_current = 0;
        user.save();
        if (view.current_job.status == 4) { // Completed
            return dialog("Complete", "Your current job has already been completed");
        } else {
            return link.jobContinue(view.current_job);
        }
    } else { // Current Job not changed, just stay on Home Screen
    }
}

function setCurrentJob() {
    view.current_job = user.current_job();
}

function populateSortAttrs() {
    console.log("Loggy Bits");
    var jobs = user.jobs.where("date != ? and sort_year = ? and sort_month = ? and sort_day = ?", null, null, null, null).toArray();
    console.log("Jobs Length: " + jobs.length);
    for (var i = 0; i < jobs.length; i ++ ) {
        var job = jobs[i];
        setSortAttributes(job);
    }
}

function setSortAttributes(job) {    
    var date = job.date;
    var year = date.getYear();
    var month = date.getMonth();
    var day = date.getDay();
    job.sort_year = year;
    job.sort_month = month;
    job.sort_day = day;
    job.save();
}

function newJob() {
    if (!user) {
        return dialog("Alert", "Your user has not been validated yet. Please restart the application");
    }
    // AUTO GEN DATA FOR DEMO
    var problems = ["Problem with softare loading", "Machine doesn't want to start", "Smoke coming from machine", "Product broken"];
    var address = ["16 Electron Ave, Technopark", "105 Roads Drive, Kempton Park", "57 Wright Rd, Danville", "6 Kruger Drive"];
    var sites = ["Alpha 9", "Cape Town", "Yellow Stone", "Silicon Valley"];
    var ids = ["9711", "7600", "1122", "2341", "3250"];
    var serials = ["12345", "11223344", "QWERT1", "TRT1212", "1213as"];
    var names = ["Tim Jish", "Michael Powell", "William Cartell","Robbie Luthia"];
    var date = new Date();
    var job = DB.job.create();
    job.date = date;
    job.created_at = date;
    job.number = getTimeRef(date);
    job.status = 0; // Pending
    job.job_type = getRandNum(11); // Call Out
    job.site = sites[getRandNum(sites.length)];
    job.atm_id = ids[getRandNum(ids.length)];
    job.merchant_name = names[getRandNum(names.length)];
    job.atm_address = address[getRandNum(address.length)];
    job.atm_serial = serials[getRandNum(serials.length)];
    job.atm_model = getRandNum(6);
    job.problem_description = problems[getRandNum(problems.length)];
    job.user(user);
    job.save();
    setSortAttributes(job);
/*var consumable = 
["2 Core flex",
'3 Core Cable',
'Antenna extension',
'ATM Keys',
'Battery 522BP',
'Blade antenna',
'Buff tape',
'Bulb',
'Cable clip 10mm',
'Cable clip 6mm',
'Cableties large',
'Cableties Medium',
'Cableties small',
'Capitec board',
'Cash security sign',
'CCTV perspex',
'CCTV sticker',
'Cell Pad power cable',
'Cell pad PSU',
'Cleaning card',
'Coach screw',
'Flou starter',
'Glue sticks',
'Hanging sign',
'Insulation tape',
'Knock ins',
'Leeno pins',
'Masking tape',
'McKenic spray',
'Omni antenna',
'PX - LRG inside',
'PX - SML arrow left',
'PX - SML arrow right',
'PX - SML ATM here',
'PX - SML ATM inside',
'Pylon stickers', 
'Quick Ref',
'Rawl bolt M10',
'Rawl bolt M8',
'Receipt roll',
'Rugby balls',
'SASWITCH stickers',
'Serial cable 1.8m',
'Serial cable 10m',
'Sticker 100',
'Sticker 20',
'Sticker 50',
'Test notes',
'Thermal head',
"Window Sticker",
"X - 7100 rubbers",
"X - 7402 rubbers",
"crate seals"];
 
    var items =
['7100 casette',
'7100 CDU main board',
'7100xe CU',
'7402 casette',
'7402 CDU main board',
'7402 CDU solenoid',
'ATM housing',
'A-Frame',
'ATM PSU',
'Canti Lightbox',
'Card reader',
'Cell pad',
'CU',
'CU main board',
'Flat lightbox',
'Function key L',
'Function key R',
'Indoor lightbox',
'Lock electronic',
'Keypad',
'Receipt printer',
'Top Arm lightbox',
'Topper X 7400',
'Topper X 7100',
'X-7100 CDU',
'X-7402 CDU',
'X-7402R- CDU',
'XE Printer',
'Crates 7100',
'Crates 7402'];
    
   
    for(var i = 1; i <= consumable.length; i++){
        view.consume[i].consumableID = i;
        view.consume[i].name = consumable[i];
        
    }
    view.consume.save();*/
    
    return dialog("Success", "New Demo Job created and assigned to you");
}


function getRandNum(len) {
    var num = Math.floor((Math.random()*len));
    if (num == len) {
        num -= 1;
    }
    return num;
}

function getTimeRef (date) {    
    var hour;
    var min;
    var sec;
    if (date.getHours() <= 9) {
        hour = "0" + date.getHours().toString();
    } else {
        hour = date.getHours().toString();
    }
    if (date.getMinutes() <= 9) {
        min = "0" + date.getMinutes().toString();
    } else {
        min = date.getMinutes().toString();
    }
    if (date.getSeconds() <= 9) {
        sec = "0" + date.getSeconds().toString();
    } else {
        sec = date.getSeconds().toString();
    }
    return hour + min + sec;
}
//official start of version 2
    