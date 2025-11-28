// Copyright (c) 2025, Akhil D and contributors
// For license information, please see license.txt

// frappe.ui.form.on("Borrow Return Entry", {
// 	refresh(frm) {

// 	},
// });
frappe.ui.form.on('Borrow Return Entry', {
    refresh(frm) {
        toggle_fields(frm);
    },
    onload(frm){
        toggle_fields(frm);
    },
    fine(frm){
        toggle_fields(frm);
    }
});

function toggle_fields(frm){
    let show = frm.doc.fine > 0;   

    frm.toggle_display("fine", show);
    frm.toggle_display("over_due_in_days", show);
}




frappe.ui.form.on('Borrow Return Entry', {
    validate(frm) {

        if (frm.doc.issue_date && frm.doc.due_date) {
            if (frm.doc.due_date < frm.doc.issue_date) {
                frappe.throw("Due Date cannot be earlier than Issue Date.");
            }
        }
        

        if (frm.doc.issue_date && frm.doc.return_date) {
            if (frm.doc.return_date < frm.doc.issue_date) {
                frappe.throw("Return Date cannot be earlier than Issue Date.");
            }
        }


        if (frm.doc.due_date && frm.doc.return_date) {
            if (frm.doc.return_date < frm.doc.due_date) {
                frappe.throw("Return Date cannot be earlier than Due Date.");
            }
        }

    }
});
