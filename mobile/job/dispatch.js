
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
    
    view.job.status = 2;
    view.job.accepted_at = new Date();
    view.job.accepted_location = view.current_location;
    //view.job.odometer_start = view.odometer_start;
    view.job.save();
    if(view.trigger ==1)
    	return link.home();
    else
        return dismiss();
}
