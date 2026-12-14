function doGet(e) {
  try {
    var requestedSheet = (e && e.parameter && e.parameter.sheetName) ? e.parameter.sheetName : "Sheet1";
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(requestedSheet);

    if (!sheet && requestedSheet === "Sheet1") {
      sheet = findContactSheet(ss, false);
    }
    if (!sheet) {
      return jsonResponse([]);
    }

    var values = sheet.getDataRange().getValues();
    if (!values || values.length === 0) {
      return jsonResponse([]);
    }

    var expectedHeaders = getExpectedHeaders(requestedSheet);
    var firstRow = values[0] || [];
    var hasHeaders = looksLikeHeaderRow(firstRow, expectedHeaders);
    var headers = hasHeaders ? firstRow : expectedHeaders;
    var dataRows = hasHeaders ? values.slice(1) : values;
    var rows = [];

    for (var i = 0; i < dataRows.length; i++) {
      var cells = dataRows[i];
      var row = {};
      for (var j = 0; j < headers.length; j++) {
        var key = String(headers[j] || "").trim();
        if (!key) continue;
        var value = cells[j];
        if (value instanceof Date) {
          value = value.toISOString();
        }
        row[key] = (value === null || value === undefined) ? "" : value;
      }

      var hasValue = false;
      for (var prop in row) {
        if (Object.prototype.hasOwnProperty.call(row, prop)) {
          if (String(row[prop]).trim() !== "") {
            hasValue = true;
            break;
          }
        }
      }
      if (hasValue) {
        rows.push(row);
      }
    }

    return jsonResponse(rows);
  } catch (error) {
    return jsonResponse({ status: "error", message: String(error) });
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ status: "error", message: "Request body is missing" });
    }

    var data = JSON.parse(e.postData.contents);
    var ss = SpreadsheetApp.getActiveSpreadsheet();

    if (data.action === "ping" || data.action === "test") {
      return jsonResponse({ status: "success", pong: true, timestamp: new Date().toISOString() });
    }
    if (data.action === "deleteContacts" || data.action === "deleteRows") {
      return handleContactAction(ss, data, "delete");
    }
    if (data.action === "updateStatus" || data.action === "bulkUpdateStatus") {
      return handleContactAction(ss, data, "updateStatus");
    }
    if (data.action === "updateBookingStatus" || data.action === "toggleBookingStatus" || data.action === "bulkUpdateBookingStatus") {
      return handleUpdateBookingStatus(ss, data);
    }
    if (data.action === "deleteBooking" || data.action === "deleteBookings") {
      return handleDeleteBooking(ss, data);
    }
    if (data.action === "saveCoupon" || data.action === "createCoupon" || data.action === "updateCoupon") {
      return handleSaveCoupon(ss, data);
    }
    if (data.action === "deleteCoupon") {
      return handleDeleteCoupon(ss, data);
    }
    if (data.action === "incrementCouponUsage") {
      return handleIncrementCouponUsage(ss, data);
    }
    if (data.action === "bulkSyncCoupons") {
      return handleBulkSyncCoupons(ss, data);
    }

    var sheetName = data.sheetName || "Sheet1";
    var sheet;
    var headers;

    if (sheetName === "Bookings" || data.action === "addBooking") {
      sheet = ss.getSheetByName("Bookings") || ss.insertSheet("Bookings");
      headers = ensureSheetHeaders(sheet, getExpectedHeaders("Bookings"), false);
      appendObjectRow(sheet, headers, data, "booking");
    } else if (sheetName === "Visitors" || data.action === "addVisitor") {
      sheet = ss.getSheetByName("Visitors") || ss.insertSheet("Visitors");
      headers = ensureSheetHeaders(sheet, getExpectedHeaders("Visitors"), false);
      appendObjectRow(sheet, headers, data, "visitor");
    } else if (sheetName === "Coupons") {
      sheet = ss.getSheetByName("Coupons") || ss.insertSheet("Coupons");
      headers = ensureSheetHeaders(sheet, getExpectedHeaders("Coupons"), true);
      appendObjectRow(sheet, headers, data, "coupon");
    } else {
      sheet = (sheetName === "Sheet1")
        ? findContactSheet(ss, true)
        : (ss.getSheetByName(sheetName) || ss.insertSheet(sheetName));
      headers = ensureSheetHeaders(sheet, getExpectedHeaders("Sheet1"), false);
      appendObjectRow(sheet, headers, data, "contact");
    }

    return jsonResponse({ status: "success", sheetName: sheet.getName() });
  } catch (error) {
    return jsonResponse({ status: "error", message: String(error) });
  }
}

function getExpectedHeaders(sheetName) {
  if (sheetName === "Bookings") {
    return [
      "id", "bookedAt", "name", "email", "phone", "businessCategory", "businessName",
      "serviceNeed", "businessGoal", "budgetRange", "targetStart", "topic",
      "start", "end", "localTime", "timeZone", "meetLink", "calendarLink",
      "notes", "paymentId", "paymentStatus", "paymentAmount", "status", "source"
    ];
  }
  if (sheetName === "Visitors") {
    return [
      "timestamp", "ip", "city", "region", "country", "browser", "os", "device", "page", "referrer"
    ];
  }
  if (sheetName === "Coupons") {
    return [
      "id", "code", "type", "value", "description", "isActive", "expiresAt", "maxUses", "usedCount", "createdAt", "updatedAt"
    ];
  }
  return [
    "submittedAt", "name", "email", "mobile", "subject", "message", "source", "status"
  ];
}

function ensureSheetHeaders(sheet, requiredHeaders, strict) {
  var lastRow = sheet.getLastRow();
  var lastColumn = sheet.getLastColumn();

  if (lastRow === 0 || lastColumn === 0) {
    sheet.getRange(1, 1, 1, requiredHeaders.length).setValues([requiredHeaders]);
    return requiredHeaders.slice();
  }

  var currentHeaders = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  if (!looksLikeHeaderRow(currentHeaders, requiredHeaders)) {
    if (strict) {
      sheet.getRange(1, 1, 1, requiredHeaders.length).setValues([requiredHeaders]);
      return requiredHeaders.slice();
    }
    // If not matching header pattern and not strict, insert required headers on row 1
    sheet.getRange(1, 1, 1, requiredHeaders.length).setValues([requiredHeaders]);
    return requiredHeaders.slice();
  }

  var known = {};
  for (var i = 0; i < currentHeaders.length; i++) {
    var key = normalizeHeader(currentHeaders[i]);
    if (key) {
      known[key] = true;
    }
  }

  var missing = [];
  for (var j = 0; j < requiredHeaders.length; j++) {
    if (!known[normalizeHeader(requiredHeaders[j])]) {
      missing.push(requiredHeaders[j]);
    }
  }

  if (missing.length > 0) {
    sheet.getRange(1, lastColumn + 1, 1, missing.length).setValues([missing]);
    currentHeaders = currentHeaders.concat(missing);
  }

  var result = [];
  for (var k = 0; k < currentHeaders.length; k++) {
    result.push(String(currentHeaders[k] || "").trim());
  }
  return result;
}

function appendObjectRow(sheet, headers, data, kind) {
  var row = [];
  for (var i = 0; i < headers.length; i++) {
    row.push(valueForHeader(headers[i], data, kind));
  }
  sheet.appendRow(row);
}

function valueForHeader(header, data, kind) {
  var key = normalizeHeader(header);

  if (kind === "coupon") {
    if (key === "id") return data.id || "";
    if (key === "code") return String(data.code || "").toUpperCase();
    if (key === "type") return data.type || "percent";
    if (key === "value") return (data.value !== undefined && data.value !== null) ? data.value : 0;
    if (key === "description") return data.description || "";
    if (key === "isactive") return (data.isActive !== false) ? "TRUE" : "FALSE";
    if (key === "expiresat") return data.expiresAt || "";
    if (key === "maxuses") return (data.maxUses !== undefined && data.maxUses !== null) ? data.maxUses : "";
    if (key === "usedcount") return (data.usedCount !== undefined && data.usedCount !== null) ? data.usedCount : 0;
    if (key === "createdat") return data.createdAt || new Date().toISOString();
    if (key === "updatedat") return data.updatedAt || new Date().toISOString();
    return (data[key] === undefined || data[key] === null) ? "" : data[key];
  }

  if (kind === "booking") {
    var bookingAliases = {
      id: data.id || "",
      bookedat: data.bookedAt || new Date().toISOString(),
      name: data.name || "",
      email: data.email || "",
      phone: data.phone || data.mobile || data.number || "",
      mobile: data.mobile || data.phone || data.number || "",
      number: data.number || data.phone || data.mobile || "",
      businesscategory: data.businessCategory || "",
      businessname: data.businessName || "",
      serviceneed: data.serviceNeed || data.topic || "",
      businessgoal: data.businessGoal || data.outcome || "",
      budgetrange: data.budgetRange || data.budget || "",
      targetstart: data.targetStart || data.timeline || "",
      topic: data.topic || data.serviceNeed || "",
      start: data.start || data.scheduledStart || "",
      end: data.end || data.scheduledEnd || "",
      localtime: data.localTime || "",
      timezone: data.timeZone || "",
      meetlink: data.meetLink || "",
      paymentid: data.paymentId || "",
      paymentstatus: data.paymentStatus || "",
      paymentamount: (data.paymentAmount !== undefined && data.paymentAmount !== null) ? String(data.paymentAmount) : "",
      status: data.status || "pending"
    };
    if (key === "phone" || key === "mobile" || key === "number") return data.phone || data.mobile || data.number || "";
    if (key === "calendarlink") return data.calendarLink || "";
    if (key === "notes") return data.notes || "";
    if (key === "source") return data.source || "portfolio-booking-google-meet";
    return Object.prototype.hasOwnProperty.call(bookingAliases, key) ? bookingAliases[key] : "";
  }

  if (kind === "visitor") {
    if (key === "timestamp") return data.timestamp || new Date().toISOString();
    return (data[key] === undefined || data[key] === null) ? "" : data[key];
  }

  if (key === "submittedat") return data.submittedAt || data.createdAt || new Date().toISOString();
  if (key === "mobile" || key === "phone" || key === "number") return data.mobile || data.phone || data.number || "";
  if (key === "subject") return data.subject || data.project || "";
  if (key === "status") return data.status || "pending";
  if (key === "source") return data.source || "portfolio-contact-form";
  return (data[key] === undefined || data[key] === null) ? "" : data[key];
}

function handleSaveCoupon(ss, data) {
  var sheet = ss.getSheetByName("Coupons") || ss.insertSheet("Coupons");
  var headers = ensureSheetHeaders(sheet, getExpectedHeaders("Coupons"), true);
  var headerMap = buildHeaderMap(headers);
  var coupon = data.coupon || data;
  var couponId = String(coupon.id || "").trim();
  var couponCode = String(coupon.code || "").trim().toUpperCase();

  if (!couponCode) {
    return jsonResponse({ status: "error", message: "Coupon code is required" });
  }

  var lastRow = sheet.getLastRow();
  var foundRow = -1;

  if (lastRow >= 2) {
    var values = sheet.getRange(2, 1, lastRow - 1, headers.length).getValues();
    for (var i = 0; i < values.length; i++) {
      var rowId = String(getCellByHeader(values[i], headerMap, "id") || "").trim();
      var rowCode = String(getCellByHeader(values[i], headerMap, "code") || "").trim().toUpperCase();

      if ((couponId && rowId === couponId) || (couponCode && rowCode === couponCode)) {
        foundRow = i + 2;
        break;
      }
    }
  }

  var rowValues = [];
  for (var j = 0; j < headers.length; j++) {
    rowValues.push(valueForHeader(headers[j], coupon, "coupon"));
  }

  if (foundRow !== -1) {
    sheet.getRange(foundRow, 1, 1, headers.length).setValues([rowValues]);
    return jsonResponse({ status: "success", action: "updated", code: couponCode });
  } else {
    sheet.appendRow(rowValues);
    return jsonResponse({ status: "success", action: "created", code: couponCode });
  }
}

function handleDeleteCoupon(ss, data) {
  var sheet = ss.getSheetByName("Coupons");
  if (!sheet || sheet.getLastRow() < 2) {
    return jsonResponse({ status: "success", deleted: 0 });
  }

  var headers = ensureSheetHeaders(sheet, getExpectedHeaders("Coupons"), true);
  var headerMap = buildHeaderMap(headers);
  var couponId = String(data.id || "").trim();
  var couponCode = String(data.code || "").trim().toUpperCase();
  var lastRow = sheet.getLastRow();
  var deletedCount = 0;

  for (var rowNumber = lastRow; rowNumber >= 2; rowNumber--) {
    var cells = sheet.getRange(rowNumber, 1, 1, headers.length).getValues()[0];
    var rowId = String(getCellByHeader(cells, headerMap, "id") || "").trim();
    var rowCode = String(getCellByHeader(cells, headerMap, "code") || "").trim().toUpperCase();

    if ((couponId && rowId === couponId) || (couponCode && rowCode === couponCode)) {
      sheet.deleteRow(rowNumber);
      deletedCount++;
    }
  }

  return jsonResponse({ status: "success", deleted: deletedCount });
}

function handleIncrementCouponUsage(ss, data) {
  var sheet = ss.getSheetByName("Coupons");
  if (!sheet || sheet.getLastRow() < 2) {
    return jsonResponse({ status: "error", message: "Coupons tab not found or empty" });
  }

  var headers = ensureSheetHeaders(sheet, getExpectedHeaders("Coupons"), true);
  var headerMap = buildHeaderMap(headers);
  var couponCode = String(data.code || "").trim().toUpperCase();
  var lastRow = sheet.getLastRow();
  var updated = false;

  var usedColIndex = headerMap.usedcount;
  var updatedColIndex = headerMap.updatedat;

  for (var rowNumber = 2; rowNumber <= lastRow; rowNumber++) {
    var cells = sheet.getRange(rowNumber, 1, 1, headers.length).getValues()[0];
    var rowCode = String(getCellByHeader(cells, headerMap, "code") || "").trim().toUpperCase();

    if (rowCode === couponCode) {
      var currentCount = Number(getCellByHeader(cells, headerMap, "usedCount")) || 0;
      var newCount = currentCount + 1;

      if (usedColIndex !== undefined) {
        sheet.getRange(rowNumber, usedColIndex + 1).setValue(newCount);
      }
      if (updatedColIndex !== undefined) {
        sheet.getRange(rowNumber, updatedColIndex + 1).setValue(new Date().toISOString());
      }
      updated = true;
      break;
    }
  }

  return jsonResponse({ status: updated ? "success" : "not_found", code: couponCode });
}

function handleBulkSyncCoupons(ss, data) {
  var sheet = ss.getSheetByName("Coupons") || ss.insertSheet("Coupons");
  var headers = ensureSheetHeaders(sheet, getExpectedHeaders("Coupons"), true);
  var coupons = Array.isArray(data.coupons) ? data.coupons : [];

  if (sheet.getLastRow() > 1) {
    sheet.deleteRows(2, sheet.getLastRow() - 1);
  }

  if (coupons.length > 0) {
    var rows = [];
    for (var i = 0; i < coupons.length; i++) {
      var row = [];
      for (var j = 0; j < headers.length; j++) {
        row.push(valueForHeader(headers[j], coupons[i], "coupon"));
      }
      rows.push(row);
    }
    sheet.getRange(2, 1, rows.length, headers.length).setValues(rows);
  }

  return jsonResponse({ status: "success", synced: coupons.length });
}

function handleUpdateBookingStatus(ss, data) {
  var sheet = ss.getSheetByName("Bookings");
  if (!sheet || sheet.getLastRow() < 2) {
    return jsonResponse({ status: "error", message: "Bookings tab not found or empty" });
  }

  var headers = ensureSheetHeaders(sheet, getExpectedHeaders("Bookings"), false);
  var headerMap = buildHeaderMap(headers);
  var lastRow = sheet.getLastRow();
  var lastColumn = sheet.getLastColumn();
  var values = sheet.getRange(2, 1, lastRow - 1, lastColumn).getValues();

  var ids = Array.isArray(data.ids) ? data.ids : (data.id ? [data.id] : []);
  var targetStart = String((data.identifier && data.identifier.start) || data.start || "").trim();
  var targetEmail = String((data.identifier && data.identifier.email) || data.email || "").trim().toLowerCase();
  var targetBookedAt = String((data.identifier && data.identifier.bookedAt) || data.bookedAt || "").trim();
  var newStatus = String(data.status || "pending").trim().toLowerCase();

  var statusColIndex = headerMap.status;
  if (statusColIndex === undefined) {
    headers = ensureSheetHeaders(sheet, ["status"], false);
    headerMap = buildHeaderMap(headers);
    statusColIndex = headerMap.status;
  }

  var updatedCount = 0;
  for (var i = 0; i < values.length; i++) {
    var row = values[i];
    var rowId = String(getCellByHeader(row, headerMap, "id") || "").trim();
    var rowStart = String(getCellByHeader(row, headerMap, "start") || "").trim();
    var rowEmail = String(getCellByHeader(row, headerMap, "email") || "").trim().toLowerCase();
    var rowBookedAt = String(getCellByHeader(row, headerMap, "bookedAt") || "").trim();

    var isMatch = false;
    if (ids.length > 0 && ids.indexOf(rowId) !== -1) {
      isMatch = true;
    } else if (targetStart && rowStart && targetStart === rowStart && (!targetEmail || targetEmail === rowEmail)) {
      isMatch = true;
    } else if (targetBookedAt && rowBookedAt && targetBookedAt === rowBookedAt && (!targetEmail || targetEmail === rowEmail)) {
      isMatch = true;
    } else if (ids.length > 0) {
      for (var j = 0; j < ids.length; j++) {
        var idCandidate = ids[j];
        if (idCandidate && ((rowEmail && idCandidate.indexOf(rowEmail) !== -1) || (rowStart && idCandidate.indexOf(rowStart) !== -1))) {
          isMatch = true;
          break;
        }
      }
    }

    if (isMatch) {
      var rowNumber = i + 2;
      sheet.getRange(rowNumber, statusColIndex + 1).setValue(newStatus);
      updatedCount++;
    }
  }

  return jsonResponse({ status: "success", updatedCount: updatedCount, newStatus: newStatus });
}

function handleDeleteBooking(ss, data) {
  var sheet = ss.getSheetByName("Bookings");
  if (!sheet || sheet.getLastRow() < 2) {
    return jsonResponse({ status: "success", deletedCount: 0 });
  }

  var headers = ensureSheetHeaders(sheet, getExpectedHeaders("Bookings"), false);
  var headerMap = buildHeaderMap(headers);
  var lastRow = sheet.getLastRow();
  var lastColumn = sheet.getLastColumn();

  var ids = Array.isArray(data.ids) ? data.ids : (data.id ? [data.id] : []);
  var targetStart = String((data.identifier && data.identifier.start) || data.start || "").trim();
  var targetEmail = String((data.identifier && data.identifier.email) || data.email || "").trim().toLowerCase();
  var targetBookedAt = String((data.identifier && data.identifier.bookedAt) || data.bookedAt || "").trim();

  var deletedCount = 0;
  for (var rowNumber = lastRow; rowNumber >= 2; rowNumber--) {
    var row = sheet.getRange(rowNumber, 1, 1, lastColumn).getValues()[0];
    var rowId = String(getCellByHeader(row, headerMap, "id") || "").trim();
    var rowStart = String(getCellByHeader(row, headerMap, "start") || "").trim();
    var rowEmail = String(getCellByHeader(row, headerMap, "email") || "").trim().toLowerCase();
    var rowBookedAt = String(getCellByHeader(row, headerMap, "bookedAt") || "").trim();

    var isMatch = false;
    if (ids.length > 0 && ids.indexOf(rowId) !== -1) {
      isMatch = true;
    } else if (targetStart && rowStart && targetStart === rowStart && (!targetEmail || targetEmail === rowEmail)) {
      isMatch = true;
    } else if (targetBookedAt && rowBookedAt && targetBookedAt === rowBookedAt && (!targetEmail || targetEmail === rowEmail)) {
      isMatch = true;
    } else if (ids.length > 0) {
      for (var j = 0; j < ids.length; j++) {
        var idCandidate = ids[j];
        if (idCandidate && ((rowEmail && idCandidate.indexOf(rowEmail) !== -1) || (rowStart && idCandidate.indexOf(rowStart) !== -1))) {
          isMatch = true;
          break;
        }
      }
    }

    if (isMatch) {
      sheet.deleteRow(rowNumber);
      deletedCount++;
    }
  }

  return jsonResponse({ status: "success", deletedCount: deletedCount });
}

function handleContactAction(ss, data, action) {
  var requestedName = data.sheetName || "Sheet1";
  var sheet = (requestedName === "Sheet1")
    ? findContactSheet(ss, false)
    : ss.getSheetByName(requestedName);
  var ids = Array.isArray(data.ids) ? data.ids : (data.id ? [data.id] : []);
  
  var cleanIds = [];
  for (var i = 0; i < ids.length; i++) {
    var cleaned = String(ids[i] || "").trim();
    if (cleaned && cleanIds.indexOf(cleaned) === -1) {
      cleanIds.push(cleaned);
    }
  }
  ids = cleanIds;

  if (!sheet || sheet.getLastRow() < 2) {
    var missingIds = ids.slice();
    var missingStatus = (action === "delete" && missingIds.length > 0 && !data.allowMissing)
      ? "error"
      : "success";
    return jsonResponse({
      status: missingStatus,
      message: (missingStatus === "error") ? "No matching contact rows were found in the sheet." : "",
      updatedCount: 0,
      deletedCount: 0,
      requestedCount: ids.length,
      missingIds: missingIds
    });
  }

  var headers = ensureSheetHeaders(sheet, getExpectedHeaders("Sheet1"), false);
  var lastColumn = sheet.getLastColumn();
  var headerRow = sheet.getRange(1, 1, 1, lastColumn).getValues()[0];
  if (!looksLikeHeaderRow(headerRow, getExpectedHeaders("Sheet1"))) {
    headerRow = getExpectedHeaders("Sheet1");
  }
  var headerMap = buildHeaderMap(headerRow);
  var deletedCount = 0;
  var deletedIds = [];
  var updatedCount = 0;

  for (var rowNumber = sheet.getLastRow(); rowNumber >= 2; rowNumber--) {
    var cells = sheet.getRange(rowNumber, 1, 1, Math.max(lastColumn, getExpectedHeaders("Sheet1").length)).getValues()[0];
    var rowId = getContactIdFromRow(cells, headerMap);
    var rowTime = String(getCellByHeader(cells, headerMap, "submittedAt") || "");
    var rowEmail = String(getCellByHeader(cells, headerMap, "email") || "").trim().toLowerCase();
    var matched = (ids.indexOf(rowId) !== -1);

    if (!matched && data.timestamps) {
      matched = (data.timestamps.indexOf(rowTime) !== -1);
    }
    if (!matched && data.identifiers) {
      for (var k = 0; k < data.identifiers.length; k++) {
        var idItem = data.identifiers[k];
        if (idItem && idItem.time === rowTime && (!idItem.email || idItem.email === rowEmail)) {
          matched = true;
          break;
        }
      }
    }
    if (!matched && data.email) {
      matched = (data.email.trim().toLowerCase() === rowEmail && (!data.submittedAt || data.submittedAt === rowTime));
    }

    if (!matched) continue;

    if (action === "delete") {
      sheet.deleteRow(rowNumber);
      deletedCount++;
      deletedIds.push(rowId);
    } else {
      var statusColumn = headerMap.status;
      if (statusColumn === undefined) {
        statusColumn = sheet.getLastColumn();
        sheet.getRange(1, statusColumn + 1).setValue("status");
        headerMap.status = statusColumn;
      }
      sheet.getRange(rowNumber, statusColumn + 1).setValue(data.status || "replied");
      updatedCount++;
    }
  }

  var missingRequestedIds = [];
  for (var m = 0; m < ids.length; m++) {
    if (deletedIds.indexOf(ids[m]) === -1) {
      missingRequestedIds.push(ids[m]);
    }
  }

  var actionStatus = (action === "delete" && missingRequestedIds.length > 0 && !data.allowMissing)
    ? "error"
    : "success";

  return jsonResponse({
    status: actionStatus,
    message: (actionStatus === "error")
      ? "Some contact messages were not found. Their IDs did not match the current sheet rows."
      : "",
    updatedCount: updatedCount,
    deletedCount: deletedCount,
    requestedCount: ids.length,
    deletedIds: deletedIds,
    missingIds: missingRequestedIds
  });
}

function findContactSheet(ss, createIfMissing) {
  var namedSheet = ss.getSheetByName("Sheet1");
  if (namedSheet) return namedSheet;

  var sheets = ss.getSheets();
  for (var i = 0; i < sheets.length; i++) {
    var name = sheets[i].getName();
    if (name !== "Visitors" && name !== "Bookings" && name !== "Coupons") {
      return sheets[i];
    }
  }

  return createIfMissing ? ss.insertSheet("Sheet1") : null;
}

function getContactIdFromRow(row, headerMap) {
  var storedId = getCellByHeader(row, headerMap, "id");
  if (storedId !== null && storedId !== undefined && String(storedId).trim()) {
    return String(storedId).trim();
  }

  var submittedAtValue = getCellByHeader(row, headerMap, "submittedAt") || getCellByHeader(row, headerMap, "createdAt");
  var submittedAt = (submittedAtValue instanceof Date) ? submittedAtValue.toISOString() : String(submittedAtValue || "");
  var email = String(getCellByHeader(row, headerMap, "email") || "").trim().toLowerCase();
  var name = String(getCellByHeader(row, headerMap, "name") || getCellByHeader(row, headerMap, "firstName") || "").trim();
  var message = String(getCellByHeader(row, headerMap, "message") || getCellByHeader(row, headerMap, "subject") || "").trim().slice(0, 40);
  
  if (!submittedAt && !email && !name && !message) return "";

  var raw = submittedAt + "|" + email + "|" + name + "|" + message;
  var digest = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, raw, Utilities.Charset.UTF_8);
  var hex = [];
  for (var i = 0; i < digest.length; i++) {
    var byteVal = digest[i];
    if (byteVal < 0) byteVal += 256;
    var byteHex = byteVal.toString(16);
    if (byteHex.length === 1) byteHex = "0" + byteHex;
    hex.push(byteHex);
  }
  return "c_" + hex.join("").slice(0, 16);
}

function looksLikeHeaderRow(row, expectedHeaders) {
  if (!row || !row.length) return false;
  var normalized = [];
  for (var i = 0; i < row.length; i++) {
    normalized.push(normalizeHeader(row[i]));
  }
  var matches = 0;
  for (var j = 0; j < expectedHeaders.length; j++) {
    if (normalized.indexOf(normalizeHeader(expectedHeaders[j])) !== -1) {
      matches++;
    }
  }
  return matches >= 2;
}

function buildHeaderMap(headerRow) {
  var map = {};
  for (var i = 0; i < headerRow.length; i++) {
    var key = normalizeHeader(headerRow[i]);
    if (key) map[key] = i;
  }
  return map;
}

function getCellByHeader(row, headerMap, headerName) {
  var index = headerMap[normalizeHeader(headerName)];
  return (index === undefined) ? "" : row[index];
}

function normalizeHeader(value) {
  return String(value || "").trim().toLowerCase();
}

function jsonResponse(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}
