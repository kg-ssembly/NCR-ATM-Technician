
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  	refreshList();
}

function takePhoto(photo) {
    return link.photo(photo);
}

function refreshList() {
    dialog(view.job.pictures.orderBy("captured", "name").toArray())
    view.photoList = view.job.pictures.orderBy("captured", "name");
}

function goContinue() {
    return link.proceed(view.job);/*
    if (view.photos.count() == 0) {
        return link.proceed(view.job);
    } else if (view.photos.where("captured = ?", 0).count() > 0) {
        return dialog("Validation Error", "All photos are required");
    } else {
        return link.proceed(view.job);
    }*/
}