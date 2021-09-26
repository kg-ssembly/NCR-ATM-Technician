
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  
}

function goContinue() {
    if (!view.picture.photo) {
        return dialog("Validation Error", "You need to take a photo");
    }
    view.picture.captured = 1;
    return dismiss();
}