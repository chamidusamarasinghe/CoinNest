// Save a PDF file on the phone. The browser uses savePdf.web.js.
// Returns true when the file is saved, or false if the user cancels.

import { Platform } from 'react-native';
import * as Print from 'expo-print';
import * as Sharing from 'expo-sharing';
import { Directory, File } from 'expo-file-system';

// The folder picker opens at the phone's Documents folder
const DOCUMENTS = 'content://com.android.externalstorage.documents/document/primary%3ADocuments';

export async function savePdf(html, fileName) {
  // 1. Make the PDF (a temporary file inside the app)
  const page = `<html><head><meta charset="utf-8" /></head><body>${html}</body></html>`;
  const pdf = await Print.printToFileAsync({ html: page });

  // iPhone: the share menu has "Save to Files"
  if (Platform.OS === 'ios') {
    await Sharing.shareAsync(pdf.uri, { mimeType: 'application/pdf' });
    return true;
  }

  // 2. Android: the user selects a folder, and we copy the PDF into it
  try {
    const folder = await Directory.pickDirectoryAsync(DOCUMENTS);
    const newFile = folder.createFile(fileName, 'application/pdf');
    newFile.write(await new File(pdf.uri).bytes());
    return true;
  } catch (error) {
    if (error.code === 'ERR_PICKER_CANCELLED') return false;
    throw error;
  }
}
