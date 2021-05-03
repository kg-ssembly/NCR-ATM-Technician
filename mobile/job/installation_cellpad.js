
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  
}

function goContinue() {
    if (view.job.cellpad_signal_strength.valueOf() == 0) {
        return dialog("Alert", "You need to specify the signal strength");
    }
    view.job.status = 3;
    view.job.commenced_at = new Date();
    view.job.save();
    return link.jobContinue();
}