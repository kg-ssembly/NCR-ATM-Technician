
// This function is called each time the view is loaded
function init() {
    
}

function goContinue() {
    user.current_job(view.job);
    user.changed_current = 1;
    user.save();
    return link.home();
}