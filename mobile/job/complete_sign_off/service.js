
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  
}

function goContinue() {
    return link.signOff(view.job);
}
function checkList(){
	return link.checkList(view.job);
}
