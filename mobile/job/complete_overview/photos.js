
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
    
    view.pictures = view.job.pictures.orderBy("name");
    if (view.pictures.toString() && view.pictures.count() > 0) {
        view.picture = view.pictures.toArray()[0];
    } else {
        view.picture = DB.picture.create();
    }
  
}

function selectPhoto(picture) {
    view.picture = picture;
}