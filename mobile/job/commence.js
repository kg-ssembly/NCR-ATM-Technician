
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  	view.timer = new Date();
    
}
/*	GPS check	*/
function calcTimeLapse(start, end) {
        var timelapse = (Number(end) - Number(start))/1000;
        return timelapse;
}
/*	GPS check	*/

function goContinue() {
    /*	GPS check	*/
        var time = new Date();
        // check GPS location, min 30 seconds
        if (!view.current_location || view.current_location.horizontal_accuracy > 300) {
        	var timelapse = calcTimeLapse(view.timer, time);
        	if (timelapse < 10) {
        		var invert = 10 - timelapse;
        		return dialog("Alert", "Please wait another " + invert.toFixed(0) + " seconds longer to try and get an accurate GPS location");
        	}
        }
    /*	GPS check	*/
    
    view.job.commenced_location = view.current_location;
    if (view.odometer_end <= view.job.odometer_start) { // End odometer not bigger than Start
        return dialog("Alert", "End Odometer must be more than starting Odometer: " + view.job.odometer_start);
    }
    view.job.odometer_end = view.odometer_end;
    
    //Signal Strength reading
   var jobType = view.job.job_type.valueOf();
    if((jobType == 0) || (jobType == 1) || (jobType == 5)){
    	return link.signal(view.job);
    }else if(jobType == 6){
        return link.atm_removal(view.job);
    }else{
    	return link.proceed(view.job);
    }
}