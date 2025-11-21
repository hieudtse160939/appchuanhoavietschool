import React, { useState } from 'react';
import { ExamPaper } from './components/ExamPaper';
import { FileUpload } from './components/FileUpload';
import { EXAM_DATA } from './constants';
import { ExamPart } from './types';
import { Printer, Eye, EyeOff, FileDown, Download } from 'lucide-react';

const App: React.FC = () => {
  const [examData, setExamData] = useState<ExamPart[]>(EXAM_DATA);
  const [showAnswers, setShowAnswers] = useState(true);

  const handleDataExtracted = (newData: any) => {
    // Validate basic structure
    if (Array.isArray(newData) && newData.length > 0) {
       setExamData(newData);
    } else if (newData.questions) {
       // Handle single part response wrapper
       setExamData([newData]);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportWord = () => {
    const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Export HTML to Word Document with JavaScript</title><style>body{font-family:'Times New Roman', serif; font-size:12pt;}</style></head><body>";
    
    // Construct HTML content for Word
    let content = `<div style="text-align:center; margin-bottom: 20px;">
      <h1 style="font-size:16pt; font-weight:bold; text-transform:uppercase;">Trường THPT Chuyên Vietschool</h1>
      <h2 style="font-size:18pt; font-weight:bold; text-transform:uppercase;">Đề Thi Chuẩn Vietschool</h2>
      <p style="font-style:italic;">Môn: Khoa Học Tự Nhiên</p>
    </div>`;

    examData.forEach(part => {
      content += `<h3 style="font-weight:bold; text-transform:uppercase; margin-top:15px;">${part.title}</h3>`;
      if(part.description) content += `<p style="font-weight:bold;">${part.description}</p>`;
      
      part.questions.forEach(q => {
        content += `<p style="margin-bottom: 5px;"><b>Câu ${q.id}:</b> ${q.text}</p>`;
        content += `<div style="margin-left: 20px;">`;
        
        // Determine layout: simplistic table or paragraphs for Word
        const options = q.options;
        options.forEach(opt => {
            const color = (showAnswers && opt.isCorrect) ? "color:blue; font-weight:bold;" : "";
            content += `<span style="${color} margin-right: 20px;"><b>${opt.label}.</b> ${opt.content}</span>`;
        });
        
        content += `</div><br/>`;
      });
    });
    
    const footer = "</body></html>";
    const sourceHTML = header + content + footer;

    const source = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(sourceHTML);
    const fileDownload = document.createElement("a");
    document.body.appendChild(fileDownload);
    fileDownload.href = source;
    fileDownload.download = 'De_Thi_Vietschool.doc';
    fileDownload.click();
    document.body.removeChild(fileDownload);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4 font-[Times New Roman]">
      <div className="max-w-[210mm] mx-auto mb-6 print:hidden">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Vietschool Exam Standardizer</h1>
          <div className="text-sm text-gray-500 italic">Tải lên PDF/Ảnh/Word để chuẩn hoá</div>
        </div>

        <FileUpload onDataExtracted={handleDataExtracted} />

        <div className="flex justify-end gap-3 sticky top-4 z-50 bg-gray-100/90 backdrop-blur p-2 rounded-lg">
            <button
            onClick={() => setShowAnswers(!showAnswers)}
            className="flex items-center gap-2 bg-white px-4 py-2 rounded-lg shadow border border-gray-200 hover:bg-gray-50 text-gray-700 font-medium transition-colors"
            >
            {showAnswers ? <EyeOff size={18} /> : <Eye size={18} />}
            {showAnswers ? 'Ẩn Đáp Án' : 'Hiện Đáp Án'}
            </button>
            
            <div className="relative group">
                <button
                className="flex items-center gap-2 bg-green-600 px-4 py-2 rounded-lg shadow text-white font-medium hover:bg-green-700 transition-colors"
                >
                <Download size={18} />
                Xuất File
                </button>
                {/* Dropdown for export options */}
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 hidden group-hover:block border border-gray-100 z-50">
                    <button onClick={handleExportWord} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Xuất Word (.doc)
                    </button>
                    <button onClick={handlePrint} className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">
                        Xuất PDF (In)
                    </button>
                </div>
            </div>

            <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg shadow text-white font-medium hover:bg-blue-700 transition-colors"
            >
            <Printer size={18} />
            In Đề Thi
            </button>
        </div>
      </div>

      <ExamPaper data={examData} showAnswers={showAnswers} />
    </div>
  );
};

export default App;