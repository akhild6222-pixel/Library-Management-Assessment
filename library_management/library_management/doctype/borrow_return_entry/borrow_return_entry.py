# Copyright (c) 2025, Akhil D and contributors
# For license information, please see license.txt

# import frappe
# For license information, please see license.txt
import frappe
from frappe.model.document import Document
from frappe.utils import getdate

class BorrowReturnEntry(Document):

    def validate(self):
        
        
        if self.return_date and self.due_date:
            rd = getdate(self.return_date)
            dd = getdate(self.due_date)

            late_days = (rd - dd).days
            self.over_due_in_days = late_days if late_days > 0 else 0  # store days

    
            self.fine = self.over_due_in_days * 5
        else:
            self.over_due_in_days = 0
            self.fine = 0
