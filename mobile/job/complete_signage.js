
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  	loadList();
}
function loadList(){
    view.signage_options = DB.signage_option.all().where("archive!=?",1).orderBy("stock_code");
    view.photo = null;
}
function clearValues(){
    view.photo = null;
}
function addSignage(){
    var today = new Date();
    var new_signage = DB.signage.create();
    new_signage.stock_code = view.selected_signage.stock_code;
    new_signage.description = view.selected_signage.description;
    new_signage.photo = view.photo;
    new_signage.captured_on = today;
    new_signage.event_number = view.job.number;
    new_signage.job(view.job);
    new_signage.save();
    clearValues();
}
function editSignage(selected){
    var deleteSignage = confirmDialog("Are you sure you want to delete this signage");
    if(deleteSignage){
        selected.destroy();
    }
    return;
    //return link.editSignage(selected);
}
function proceed(){
    if(view.job.signages.count() < 1)
        return dialog("Please add a Signage before you continue");
    return link.complete_photos(view.job);
}