
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  
}

function goContinue() {
    if (!view.photo.photo) {
        return dialog("Validation Error", "You need to take a photo");
    }
    view.photo.captured = 1;
    return dismiss();
}