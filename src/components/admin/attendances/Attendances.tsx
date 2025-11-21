// import React, { useEffect, useState } from 'react';
// import AttendanceForm from './AttendanceForm';
// import AddIcon from '@mui/icons-material/Add';
// import EditIcon from '@mui/icons-material/Edit';
// import DeleteIcon from '@mui/icons-material/Delete';
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   IconButton,
//   Box,
//   Typography,
//   Button,
//   TextField,
//   TablePagination,
// } from '@mui/material';
// import FilterAltIcon from '@mui/icons-material/FilterAlt';
// import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
// import FileUploadIcon from '@mui/icons-material/FileUpload';
// import BulkUpload from './BulkUpload';
// import axios from 'axios';
// import { apiClient } from '../../../../config/route.config';
// import { atten } from '@/src/assets/admin/adminicon';

// interface Attendance {
//   sl: number;
//   empid: string;
//   companyid: string;
//   attendance_date: string;
//   clock_in_time: string;
//   clock_out_time: string;
//   time_difference: number; // Assume this is in hours
//   createdBy: string;
//   updatedBy: string;
//   status: number;
// }

// const AttendancePage: React.FC = () => {
//   const [attendanceData, setAttendanceData] = useState<Attendance[]>([]);
//   const [filteredData, setFilteredData] = useState<Attendance[]>([]);
//   const [empidFilter, setEmpidFilter] = useState<string>('');
//   const [monthFilter, setMonthFilter] = useState<string>('');
//   const [yearFilter, setYearFilter] = useState<string>('');
//   const [page, setPage] = useState(0);
//   const [rowsPerPage, setRowsPerPage] = useState(5);
//   const [isFormOpen, setIsFormOpen] = useState(false);
//   const [open, setOpen] = useState(false);

//   const handleEditClick = () => {
//     setIsFormOpen(true);
//   };

//   const handleFormClose = () => {
//     setIsFormOpen(false);
//   };

//   const handleFetch = async () => {
//     try {
//       const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
//       const response = await apiClient.get(`/daily-attendance/getall`, {
//         headers: { Authorization: `Bearer ${token}` },
//         withCredentials: true,
//       });
//       setAttendanceData(response.data);
//       setFilteredData(response.data);
//     } catch (error) {
//       console.error("Error fetching attendance data:", error);
//     }
//   };

//   useEffect(() => {
//     handleFetch();
//   },[]);

//   const handleFilter = () => {
//     const filtered = attendanceData.filter((attendance) => {
//       const attendanceMonth = new Date(attendance.attendance_date).getMonth() + 1;
//       const attendanceYear = new Date(attendance.attendance_date).getFullYear();
//       return (
//         (!empidFilter || attendance.empid.includes(empidFilter)) &&
//         (!monthFilter || attendanceMonth === parseInt(monthFilter.split('-')[1])) &&
//         (!yearFilter || attendanceYear === parseInt(yearFilter))
//       );
//     });
//     setFilteredData(filtered);
//     setPage(0);
//   };

//   const handleClear = () => {
//     setEmpidFilter('');
//     setMonthFilter('');
//     setYearFilter('');
//     setFilteredData(attendanceData);
//   };

//   const handleChangePage = (event: unknown, newPage: number) => {
//     setPage(newPage);
//   };

//   const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setRowsPerPage(parseInt(event.target.value, 10));
//     setPage(0);
//   };

//   return (
//     <section className="w-full main-containerAdmin flex flex-col items-start justify-start gap-6 my-2">
//       <BulkUpload open={open} setOpen={setOpen} />
//       <Box className="w-full flex flex-col gap-4">
//         <Box className="flex items-center justify-start gap-2">
//           <Typography variant='h6' className='text-xl text-[#5A12CF] flex gap-3 font-semibold'>
//             <img src={atten.src} alt='' className='h-6' />Attendance
//           </Typography>
//         </Box>
//         <Box className="w-full flex items-center justify-between gap-4">
//           <Box className="flex items-center gap-4">
//             <TextField
//               label="Employee Id"
//               variant="outlined"
//               size="small"
//               value={empidFilter}
//               onChange={(e) => setEmpidFilter(e.target.value)}
//               className="bg-gradient-to-t from-[#6B23CA] to-[#f2e8ff] text-black focus:outline-none px-4 py-2 rounded-full"
//             />
//             <TextField
//               label="Month"
//               type="month"
//               variant="outlined"
//               size="small"
//               InputLabelProps={{ shrink: true }}
//               value={monthFilter}
//               onChange={(e) => setMonthFilter(e.target.value)}
//               className="bg-gradient-to-t from-[#6B23CA] to-[#F4ECFF] text-black focus:outline-none px-4 py-2 rounded-full"
//             />
//             <TextField
//               label="Year"
//               type="number"
//               variant="outlined"
//               size="small"
//               InputLabelProps={{ shrink: true }}
//               value={yearFilter}
//               onChange={(e) => setYearFilter(e.target.value)}
//               className="bg-gradient-to-t from-[#6B23CA] to-[#F4ECFF] text-black focus:outline-none px-4 py-2 rounded-full"
//             />
//           </Box>
//           <Box className="flex items-center gap-4">
//             <Button
//               variant="contained"
//               className="bg-gradient-to-t from-[#6B23CA] to-[#5A12CF] text-sm font-bold capitalize shadow-md"
//               startIcon={<FilterAltIcon />}
//               onClick={handleFilter}
//             >
//               Filter
//             </Button>
//             <Button
//               variant="contained"
//               className="bg-gradient-to-t from-[#5F1B81] to-[#5A12CF] text-sm font-bold capitalize text-white shadow-md"
//               startIcon={<FilterAltOffIcon />}
//               onClick={handleClear}
//             >
//               Clear
//             </Button>
//             <Button
//               variant="contained"
//               className="bg-gradient-to-t from-[#6B23CA] to-[#F4ECFF] text-sm font-bold capitalize shadow-md"
//               onClick={() => { setOpen(true); }}
//               startIcon={<FileUploadIcon />}
//             >
//               Bulk Upload
//             </Button>
//           </Box>
//         </Box>
//       </Box>
//       <Box className="w-full overflow-x-auto shadow-[-4px_4px_17px_0px_#6B23CA]">
//         <TableContainer component={Paper}>
//           <Table>
//             <TableHead>
//               <TableRow className='bg-gradient-to-t from-[#6B23CA] to-[#F4ECFF]'>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Sl</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Employee ID</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Company ID</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Date</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Check In</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Check Out</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Time Difference</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Created By</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Updated By</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Status</TableCell>
//                 <TableCell className='text-white font-bold text-xs text-center shadow-[-4px_4px_7px_0px_#6B23CA]'>Action</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((attendance, index) => (
//                 <TableRow key={attendance.sl} className='hover:bg-gradient-to-t from-[#6B23CA] to-[#F4ECFF]'>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.sl}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.empid}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.companyid}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.attendance_date}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.clock_in_time}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.clock_out_time}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.time_difference}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.createdBy}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.updatedBy}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>{attendance.status}</TableCell>
//                   <TableCell className='text-black font-bold text-xs text-center'>
//                     <IconButton onClick={handleEditClick} className='text-[#5A12CF]'>
//                       <EditIcon />
//                     </IconButton>
//                     <IconButton className='text-red-600'>
//                       <DeleteIcon />
//                     </IconButton>
//                   </TableCell>
//                 </TableRow>
//               ))}
//             </TableBody>
//           </Table>
//         </TableContainer>
//         <TablePagination
//           component="div"
//           count={filteredData.length}
//           page={page}
//           onPageChange={handleChangePage}
//           rowsPerPage={rowsPerPage}
//           onRowsPerPageChange={handleChangeRowsPerPage}
//         />
//       </Box>
//     </section>
//   );
// };

// export default AttendancePage;

import React, { useEffect, useState } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, IconButton,
  Box, Typography, Button, TextField, TablePagination
} from '@mui/material';
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  FilterAlt as FilterAltIcon, FilterAltOff as FilterAltOffIcon,
  FileUpload as FileUploadIcon
} from '@mui/icons-material';
import axios from 'axios';
import { apiClient } from '../../../../config/route.config';
import BulkUpload from './BulkUpload';
import { atten } from '@/src/assets/admin/adminicon';

interface Attendance {
  sl: number;
  empid: string;
  companyid: string;
  attendance_date: string;
  clock_in_time: string;
  clock_out_time: string;
  time_difference: number;
  createdBy: string;
  updatedBy: string;
  attendance_status: string;
}

const AttendancePage: React.FC = () => {
  const [attendanceData, setAttendanceData] = useState<Attendance[]>([]);
  const [filteredData, setFilteredData] = useState<Attendance[]>([]);
  const [filters, setFilters] = useState({ empid: '', month: '', year: '' });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [open, setOpen] = useState(false);

  const handleFetch = async () => {
    try {
      const token = localStorage.getItem('accessToken') || sessionStorage.getItem('accessToken');
      const response = await apiClient.get('/daily-attendance/getall', {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });
      console.log("API Response:", response);

      const { data } = response;
      if (Array.isArray(data)) {
        setAttendanceData(data);
        setFilteredData(data);
      } else if (data && data.data && Array.isArray(data.data)) {
        setAttendanceData(data.data);
        setFilteredData(data.data);
      } else {
        console.error('API response is not an array:', data);
        setAttendanceData([]);
        setFilteredData([]);
      }
    } catch (error) {
      console.error("Error fetching attendance data:", error);
      setAttendanceData([]);
      setFilteredData([]);
    }
  };
  

  useEffect(() => {
    handleFetch();
  }, []);

  const handleFilter = () => {
    const filtered = attendanceData.filter(({ attendance_date, empid }) => {
      const month = new Date(attendance_date).getMonth() + 1;
      const year = new Date(attendance_date).getFullYear();
      return (
        (!filters.empid || empid.includes(filters.empid)) &&
        (!filters.month || month === parseInt(filters.month.split('-')[1])) &&
        (!filters.year || year === parseInt(filters.year))
      );
    });
    setFilteredData(filtered);
    setPage(0);
  };

  const handleClear = () => {
    setFilters({ empid: '', month: '', year: '' });
    setFilteredData(attendanceData);
  };

  const handleChange = (field: string, value: string) => {
    setFilters(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section className="main-containerAdmin">
      <BulkUpload open={open} setOpen={setOpen} />
      <Box className="mb-4">
        <Typography variant='h5' className='text-2xl text-[#282461] flex items-center gap-3'>
          <img src={atten.src} alt='' className='h-6' /> Attendance
        </Typography>
      </Box>
      <Box className="flex items-center gap-4 mb-4">
        <TextField
          label="Employee Id" size="small" value={filters.empid}
          onChange={(e) => handleChange('empid', e.target.value)}
          className="bg-gradient-to-t from-[#ee7623] to-[#f2e8ff] text-black rounded-full"
        />
        <TextField
          label="Month" type="month" size="small" value={filters.month}
          onChange={(e) => handleChange('month', e.target.value)}
          className="bg-gradient-to-t from-[#ee7623] to-[#f2e8ff] text-black rounded-full"
        />
        <TextField
          label="Year" type="number" size="small" value={filters.year}
          onChange={(e) => handleChange('year', e.target.value)}
          className="bg-gradient-to-t from-[#ee7623] to-[#f2e8ff] text-black rounded-full"
        />
        <Button
          variant="contained" onClick={handleFilter}
          className="bg-gradient-to-t from-[#ee7623] to-[#282461] text-sm"
          startIcon={<FilterAltIcon />}
        >
          Filter
        </Button>
        <Button
          variant="contained" onClick={handleClear}
          className="bg-gradient-to-t from-[#ee7623] to-[#282461] text-sm"
          startIcon={<FilterAltOffIcon />}
        >
          Clear
        </Button>
        <Button
          variant="contained" onClick={() => setOpen(true)}
          className="bg-gradient-to-t from-[#ee7623] to-[#282461] text-sm"
          startIcon={<FileUploadIcon />}
        >
          Bulk Upload
        </Button>
      </Box>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow className='bg-gradient-to-t from-[#ee7623] to-[#282461]'>
              {['Sl', 'Employee ID', 'Date', 'Check In', 'Check Out', 'Time Difference','status', 'Action'].map((header) => (
                <td key={header} className='text-white font-bold text-xs text-center h-10'>{header}</td>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
          {Array.isArray(filteredData) && filteredData.length > 0 ? (
            filteredData.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
              <TableRow key={row.sl} className="hover:bg-gradient-to-t from-[#ee7623] to-[#F4ECFF]">
                <TableCell className="text-black font-bold text-xs text-center">{row.sl}</TableCell>
                <TableCell className="text-black font-bold text-xs text-center">{row.empid}</TableCell>
                {/* <TableCell className="text-black font-bold text-xs text-center">{row.companyid}</TableCell> */}
                <TableCell className="text-black font-bold text-xs text-center">{row.attendance_date}</TableCell>
                <TableCell className="text-black font-bold text-xs text-center">{row.clock_in_time.slice(11,19)}</TableCell>
                <TableCell className="text-black font-bold text-xs text-center">{row.clock_out_time.slice(11,19)}</TableCell>
                <TableCell className="text-black font-bold text-xs text-center">{row.time_difference}</TableCell>
                <TableCell className="text-black font-bold text-xs text-center">{row.attendance_status}</TableCell>
                <TableCell className="text-black font-bold text-xs text-center">
                  <IconButton className="text-[#5A12CF]">
                    <EditIcon />
                  </IconButton>
                  <IconButton className="text-red-600">
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={8} className="text-center">
                No data available or unable to fetch data.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div" count={filteredData.length}
        page={page} onPageChange={(e, newPage) => setPage(newPage)}
        rowsPerPage={rowsPerPage} onRowsPerPageChange={(e) => setRowsPerPage(parseInt(e.target.value))}
      />
    </section>
  );
};

export default AttendancePage;
