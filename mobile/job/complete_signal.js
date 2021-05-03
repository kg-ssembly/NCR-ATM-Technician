
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown 
    setValues();
}
function setValues(){
    var today = new Date();
    view.time = today;
    view.signal = 0;
}
function oldInit(){
    var date = new Date();
    if (!view.job.signal_time_1)
        view.job.signal_time_1 = date;
    if (!view.job.signal_time_2)
        view.job.signal_time_2 = date;
    if (!view.job.signal_time_3)
        view.job.signal_time_3 = date;
    if (!view.job.signal_time_4)
        view.job.signal_time_4 = date; 
}

function goContinue() {
    // Enums chosen
    if (view.job.signal_strength_1 == 0) {
        return dialog("Alert", "You need to provide a strength reading for Reading 1");
    }
    if (view.job.signal_strength_2 == 0) {
        return dialog("Alert", "You need to provide a strength reading for Reading 2");
    }
    if (view.job.signal_strength_3 == 0) {
        return dialog("Alert", "You need to provide a strength reading for Reading 3");
    }
  /*  if (view.job.signal_strength_4 == 0) {
        return dialog("Alert", "You need to provide a strength reading for Reading 4");
    }*/
    // Times at least 5 Minutes apart
    if ((view.job.signal_time_2 - view.job.signal_time_1)/(1000*60) < 5) { // Less than Minutues
        return dialog("Alert", "Reading 2 needs to be at least 5 minutes later than Reading 1");
    }
    if ((view.job.signal_time_3 - view.job.signal_time_2)/(1000*60) < 5) { // Less than Minutues
        return dialog("Alert", "Reading 3 needs to be at least 5 minutes later than Reading 2");
    }
   /* if ((view.job.signal_time_4 - view.job.signal_time_3)/(1000*60) < 5) { // Less than Minutues
        return dialog("Alert", "Reading 4 needs to be atleast 5 minutes later than Reading 3");
    }*/
    
    //Return to Signage
 /*   view.job.commenced_location = view.current_location;
    if (view.odometer_end <= view.job.odometer_start) { // End odometer not bigger than Start
        return dialog("Alert", "End Odometer must be more than starting Odometer: " + view.job.odometer_start);
    }
    view.job.odometer_end = view.odometer_end; */
    var jobType = view.job.job_type.valueOf();
    if(jobType == 1){
    	return link.installation_pad(view.job);
    }else{
     return link.proceed(view.job);
    }
    /*switch (view.job.job_type.valueOf()) {
        case 1: // Installation
            return link.signage(view.job);
        case 5: // Relocation
            return link.signage(view.job);
        default:
            return link.photos(view.job);
    }*/
}
function saveSignal(){
    var new_signal = DB.signal.create();
    new_signal.signal_date = view.time;
    new_signal.signal_strength = view.signal;
    new_signal.event_number = view.job.number;
    new_signal.job(view.job);
    new_signal.save();
    setValues();
    
}
function proceed(){
    if(view.job.job_type == 1){
    	return link.installation_pad(view.job);
    }else{
     return link.proceed(view.job);
    }
}