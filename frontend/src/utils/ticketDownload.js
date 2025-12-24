import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export const downloadTicketAsPNG = async (element, filename) => {
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      allowTaint: true
    })

    const link = document.createElement('a')
    link.download = `${filename}.png`
    link.href = canvas.toDataURL('image/png')
    link.click()
  } catch (error) {
    console.error('Failed to download PNG:', error)
    alert('Failed to download ticket as PNG. Please try again.')
  }
}

export const downloadTicketAsPDF = async (element, filename) => {
  try {
    const canvas = await html2canvas(element, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      allowTaint: true
    })

    const imgData = canvas.toDataURL('image/png')
    const pdf = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    })

    const imgWidth = 297 // A4 landscape width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
    pdf.save(`${filename}.pdf`)
  } catch (error) {
    console.error('Failed to download PDF:', error)
    alert('Failed to download ticket as PDF. Please try again.')
  }
}