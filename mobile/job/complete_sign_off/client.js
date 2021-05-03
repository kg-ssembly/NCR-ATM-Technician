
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
    view.job.completed_location = view.current_location;
    view.job.completed_at = new Date();
    calculateBillingDetails(view.job);
    view.job.status = 4;
    view.job.save();
    return link.home();
}

function calculateBillingDetails(job) {
    var distance = job.odometer_end - job.odometer_start;
    job.distance = "" + distance + " km";
    var travel_time = job.commenced_at - job.accepted_at;
    job.travel_time = formatBillingTime(travel_time);
    var labour_time = job.completed_at - job.commenced_at;
    job.labour_time = formatBillingTime(labour_time);
    var ttr = job.completed_at - job.created_at;
    job.ttr = formatBillingTime(ttr);
    job.save();
}

function formatBillingTime(time) {
    var h_rem = time % (1000 * 60 * 60); // Hours remainder
    var hours = (time - h_rem) / (1000 * 60 * 60);
    var m_rem = h_rem % (1000 * 60); // Minutes remainder
    var minutes = (h_rem - m_rem) / (1000 * 60);
    var s_rem = m_rem % (1000); // Seconds remainder
    var seconds = (m_rem - s_rem) / (1000);
    return hours + "hrs " + minutes + "mins " + seconds + " secs"; 
}