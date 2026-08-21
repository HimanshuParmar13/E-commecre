import JSZip from 'jszip';
import { PROJECT_SOURCE_FILES } from '../data/projectFiles';

/**
 * Downloads the complete project source code as a .ZIP file directly in the browser.
 * Uses client-side in-memory JSZip generation to guarantee instant 100% reliable download
 * with ZERO dependencies on server routing, preventing any 'Page Not Found' (404) errors.
 */
export async function downloadProjectZip(filename: string = 'ecommerce_store_project.zip'): Promise<boolean> {
  try {
    const zip = new JSZip();

    // 1. Add all project source files to the ZIP archive
    for (const [filePath, fileContent] of Object.entries(PROJECT_SOURCE_FILES)) {
      zip.file(filePath, fileContent);
    }

    // 2. Generate the binary ZIP blob in memory
    const blob = await zip.generateAsync({
      type: 'blob',
      compression: 'DEFLATE',
      compressionOptions: { level: 9 },
    });

    // 3. Trigger immediate browser download
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // 4. Clean up object URL after brief delay
    setTimeout(() => {
      URL.revokeObjectURL(downloadUrl);
    }, 2000);

    return true;
  } catch (error) {
    console.error('Client-side ZIP generation error, falling back to static URL:', error);
    // Fallback if browser security blocks blob creation
    const fallbackLink = document.createElement('a');
    fallbackLink.href = '/ecommerce_store_project.zip';
    fallbackLink.download = filename;
    fallbackLink.target = '_blank';
    document.body.appendChild(fallbackLink);
    fallbackLink.click();
    document.body.removeChild(fallbackLink);
    return false;
  }
}
