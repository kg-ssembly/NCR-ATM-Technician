var INSTALLPHOTOS = ["Installation Photo: Front (2m)", "Installation Photo: Front (10m)", "Installation Photo: Side (2m)"];
var SIGNAGEPHOTOS = ["Signage Photo: Front", "Signage Photo: Side"];
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  
}

function goContinue() {
    var photoTypes;
    switch (view.job.job_type.valueOf()) {
        case 0: // Call Out
            photoTypes = [];
            assignPhotos(photoTypes);
            return link.parts(view.job);
        case 1: // Installation
            photoTypes = ["installation", "signage"];
            assignPhotos(photoTypes);
            return link.installation(view.job);
        case 2: // Signage
            photoTypes = ["signage"];
            assignPhotos(photoTypes);
            return link.parts(view.job);
        case 3: // Preventative Maintenance
            photoTypes = [];
            assignPhotos(photoTypes);
            return link.parts(view.job);
        case 5: // Relocation
            photoTypes = ["installation", "signage"];
            assignPhotos(photoTypes);
            return link.installation(view.job);
        case 10: // Damage Assessment
            photoTypes = ["installation", "signage"];
            assignPhotos(photoTypes);
            return link.photos(view.job);
        default: 
            return link.consumables(view.job);
    }
}

function assignPhotos(types) {
    var i;
    var name;
    var photos;
    if (types.indexOf("installation") >= 0) { // Assign installation photos
        photos = INSTALLPHOTOS;
        for (i = 0; i < photos.length; i++) {
            name = photos[i];
            var iPhoto = view.job.pictures.where("name = ?", name).toArray()[0];
            if (!iPhoto) {
                iPhoto = DB.picture.create();
                iPhoto.name = name;
                iPhoto.captured = 0;
                iPhoto.job(view.job);
                iPhoto.save();
            }
        }
    }
    if (types.indexOf("signage") >= 0) { // Assign signage photos
        photos = SIGNAGEPHOTOS;
        for (i = 0; i < photos.length; i++) {
            name = photos[i];
            var sPhoto = view.job.pictures.where("name = ?", name).toArray()[0];
            if (!sPhoto) {
                sPhoto = DB.picture.create();
                sPhoto.name = name;
                sPhoto.captured = 0;
                sPhoto.job(view.job);
                sPhoto.save();
            }
        }
    }
}