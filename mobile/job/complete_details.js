var INSTALLPHOTOS = ['Installation Photo: Front (2m)', 'Installation Photo: Front (10m)', 'Installation Photo: Side (2m)'];
var SIGNAGEPHOTOS = ['Signage Photo: Front', 'Signage Photo: Side'];
var CALLOUTPHOTOS = ['Photo 1', 'Photo 2', 'Photo 3', 'Photo 4', 'Photo 5'];

// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown

}

function goContinue() {
    var photoTypes;
    switch (view.job.job_type.valueOf()) {
        case 0: // Call Out
            photoTypes = ['callout'];
            assignPhotos(photoTypes);
            return link.parts(view.job);
        case 1: // Installation
            photoTypes = ['installation', 'signage'];
            assignPhotos(photoTypes);
            return link.installation(view.job);
        case 2: // Signage
            photoTypes = ['signage'];
            assignPhotos(photoTypes);
            return link.parts(view.job);
        case 3: // Preventative Maintenance
            photoTypes = [];
            assignPhotos(photoTypes);
            return link.parts(view.job);
        case 5: // Relocation
            photoTypes = ['installation', 'signage'];
            assignPhotos(photoTypes);
            return link.installation(view.job);
        case 10: // Damage Assessment
            photoTypes = ['installation', 'signage'];
            assignPhotos(photoTypes);
            return link.photos(view.job);
        default:
            return link.consumables(view.job);
    }
}

function assignPhotos(types) {
    if (types.indexOf('installation') >= 0) { // Assign installation photos
        createPhotoObjects(INSTALLPHOTOS);
    }
    if (types.indexOf('signage') >= 0) { // Assign signage photos
        createPhotoObjects(SIGNAGEPHOTOS);
    }
    if (types.indexOf('callout') >= 0) { // Assign signage photos
        createPhotoObjects(CALLOUTPHOTOS);
    }
}

function createPhotoObjects(photos) {
    for (var i = 0; i < photos.length; i++) {
        var name = photos[i];
        var photo = DB.picture.create();
        photo.name = name;
        photo.captured = 0;
        photo.job(view.job);
        photo.save();
    }
}
