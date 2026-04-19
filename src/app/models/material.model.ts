export interface StudyMaterial {
  id: string;
  title: string;
  description: string;
  subject: string;
  semester: number;
  uploadedBy: string;
  uploadDate: string;
  fileType: 'PDF' | 'DOCX' | 'PPT' | 'Video' | 'Link';
  fileName?: string;
  resourceLink: string;
}
