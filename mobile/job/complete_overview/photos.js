
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
    
    view.photos = view.job.photos.orderBy("name");
    if (view.photos.toString() && view.photos.count() > 0) {
        view.photo = view.photos.toArray()[0];
    } else {
        view.photo = DB.photo.create();
    }
  
}

function selectPhoto(photo) {
    view.photo = photo;
}