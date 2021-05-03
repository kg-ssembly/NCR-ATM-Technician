
// This function is called each time the view is loaded
function init() {
    // initialize any data here that should be available when the view is shown
  view.stock_items = DB.stock_item_catalogue.all().orderBy("itemID");
}

function savePart() {
    //put if for serial here...
    if(view.selected_item.itemID == "IT33"){
        view.part.serial_new = "N/A";
        view.part.serial_old = "N/A";
    }
    if(!view.part.serial_new || view.part.serial_new=== null)
        return dialog("Enter a Serial Number");
    
    view.part.name = view.selected_item.name;
    view.part.save();
    return dismiss();
}

function deletePart() {
    view.part.destroy();
    return dismiss();
}