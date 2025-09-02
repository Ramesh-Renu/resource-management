import { useEffect, useState } from 'react';
import PopupModal from '../../../common/PopupModal';
import SelectDropDown from "../../../common/SelectDropDown";
import { useProjects, useTools } from '../../../../hooks/useMaster';
import useAuth from '../../../../hooks/useAuth';
import { useTimesheet } from '../../../../hooks/useTimesheet';
import { createColumnHelper } from '@tanstack/react-table';
import Table from '../../../common/Table';
import { showToast } from '../../../../store/slice/toast';
import { useDispatch } from 'react-redux';
import { PickerDate, RangePickerDate } from '@euroland/react';
import { formatDateToYYYYMMDD, getCurrentWeek } from '../../../../utils/common';
import DateRangePicker from './DateRangePicker';

const DailyProgress = () => {

    /** VARIABLE DECLARATION */
    const [toolsList] = useTools();
    const [projectsList] = useProjects();
    const [{ data: auth }] = useAuth();
    const [taskList, {getTaskList, saveTask, deleteTask, getTaskListByDate}] = useTimesheet();
    const [showModalPopup, setShowModalPopup] = useState(false);
    const [deletePopup, updateDeletePopup] = useState(false);
    const [tempData, setTempData] = useState();
    const dispatch = useDispatch();
    const [showLoading, setshowLoading] = useState(false);
    const [formSubmitted, setFormSubmitted] = useState(false);
    const currentDate = new Date();
    const { startOfWeek, endOfWeek, weekNumber } = getCurrentWeek();    
    const [startDate, setStartDate] = useState(startOfWeek);
    const [endDate, setEndDate] = useState(endOfWeek);
    const minDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const maxDate = new Date(currentDate.getFullYear(), currentDate.getMonth()+1, 0); 
    const [sorting, setSorting] = useState([
      {
        id: "date",
        desc: false,
      }
    ]);

    /** TABLE COLUMNS */
    const columnHelper = createColumnHelper();
    const EditCell = ({ row, table }) => {
        const givenDate = new Date(row.original.date);
        const isSameMonth = givenDate.getMonth() === currentDate.getMonth() && givenDate.getFullYear() === currentDate.getFullYear();
        return (
            <>
            { isSameMonth && (
                <div className="edit-cell-container">
                    <>
                    <button onClick={()=> handleTaskUpdate(row.original)} name="edit">
                        <span className="icon-pencil"></span>
                    </button>
                    <button onClick={()=> removeTask(row.original)} name="remove">
                        <span className="icon-trash"></span>
                    </button>
                    </>
                </div>
            )}
            </>            
        )
    }
    const columns = [
        columnHelper.accessor('date', {
            header: 'Date',
            cell: (info) => info.getValue(),
        })                
    ]
     // ONLY FOR SUPPORT USERS SHOW TICKET ID
    if (auth.details?.employee_category && auth.details?.employee_category=="Support") {
        columns.push(
            columnHelper.accessor('ticket_id', {
                header: 'Ticket Id',
                cell: (info) => info.getValue(),
            }),            
        );
    }else{
        columns.push(
            columnHelper.accessor('tool', {
                header: 'Tools/Project',
                cell: (info) => info.getValue(),
            })
        )
    }
    // COMMON FIELDS
    columns.push(
        columnHelper.accessor('task', {
            header: 'Task name',
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor('comments', {
            header: 'Description',
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor('status', {
            header: 'Status',
            cell: (info) => info.getValue(),
        }),
        columnHelper.accessor('hours_spent', {
            header: 'Hours',
            cell: (info) => info.getValue(),
        }),
        columnHelper.display({
            header: 'Actions',
            id: 'edit',
            cell: EditCell
        })
    )

    /** USED TO HANDLE ADD/EDIT TASK POPUP */
    const handleTaskUpdate = (data) => {
        if(data){
            setTempData(data);
            setFormData({
                taskDate: data.date,
                taskType: taskTypeOption.filter((n) => n.id == data.task_type),
                toolProjectName: data.tool,
                toolProjectName: (data.task_type=="Tool" ? toolOption.filter((n) => n.id == data.tool) : projectOption.filter((n) => n.id == data.tool) ),
                taskName: data.task,
                description: data.comments,
                status: statusOption.filter((n) => n.id == data.status),
                hoursSpend: data.hours_spent,
                ticketId: data.ticket_id,
                ticketSource: data.ticket_system,
                clientName: data.client
            });
            setErrors({});
            setShowModalPopup(true);
        }else{
            setTempData('');
            resetForm();
            setErrors({});
            setShowModalPopup(true);
        }
    }

    /** RESET FORM */
    const resetForm = () => {
        setFormData({
            taskDate: '',
            taskType: [],
            toolProjectName: [],
            taskName: '',
            description: '',
            status: '',
            hoursSpend: '',

            ticketId: '',
            ticketSource: '',
            clientName: ''
        });
    }

    /** TRIGGERED FOR DELETE POPUP CONFIMATION */
    const removeTask = (e) => {
        updateDeletePopup(true);
        setTempData(e);
    }

    /** USED TO HANDLE DELETE TASK */
    const handleDeleteBoard = () => {
        const param = {
            "work_id": tempData.work_id,
            "date": tempData.date
        }
        deleteTask(param).then((res) => {
            if (res.payload.status) {
                dispatch(
                  showToast({ message: res.payload.message, variant: "success" })
                );
                // getTaskList();
                getTaskListByDate(`${'from_date='+ formatDateToYYYYMMDD(startDate) + '&to_date='+formatDateToYYYYMMDD(endDate)}`);
            } else {
                dispatch(
                  showToast({ message: res.payload.message, variant: "danger" })
                );
            }
            /** RESET TO INITIAL STATE AND HIDE POPUP  */
            updateDeletePopup(false);
            setTempData('');
        });
    }

    /** HIDE POPUP */
    const closeModal = (close) => {
        setShowModalPopup(false);
        updateDeletePopup(false);        
        setTempData('');
        resetForm();
        setErrors({});
    };

    /** FORM  */
    const [formData, setFormData] = useState({
        taskDate: '',
        taskType: [],
        toolProjectName: [],
        taskName: '',
        description: '',
        status: '',
        hoursSpend: '',
        ticketId: '',
        ticketSource: '',
        clientName: ''
    });

    const [errors, setErrors] = useState({});
    const validateField = (fieldName, value, validationErrors) => {
        const { taskType } = formData;
      
        if (!value && !((taskType[0].id === 'Project' || taskType[0].id === 'Other') && (fieldName === 'ticketId' || fieldName === 'ticketSource' || fieldName === 'clientName' || (taskType[0].id === 'Other' && fieldName === 'toolProjectName')))) {
          validationErrors[fieldName] = 'This field is required.';
        } else {
          validationErrors[fieldName] = '';
        }
      
        setErrors(validationErrors);
      
        return validationErrors;
    };
    const handleInputChange = (fieldName, value) => {
        setFormData((prevData) => {
            const updatedData = { ...prevData, [fieldName]: value };        
            // Reset toolProjectName if taskType is changed
            if (fieldName === "taskType") {
              updatedData["toolProjectName"] = "";
              updatedData["taskName"] = "";
            }    
            if(fieldName=="taskDate"){
                if(value){
                    const inputDate = new Date(value);
                    const year = inputDate.getFullYear();
                    const month = (inputDate.getMonth() + 1).toString().padStart(2, '0'); // Months are 0-indexed
                    const day = inputDate.getDate().toString().padStart(2, '0');
                    const formattedDate = `${year}-${month}-${day}`;
                    updatedData["taskDate"] = formattedDate;
                }
            }
            return updatedData;
        });
        
        if(fieldName=="taskType"){
            if(value[0].id=="Project" || value[0].id=="Other"){                
                setErrors((prevError)=> ({
                    ...prevError,
                    ['ticketId']: '',
                    ['ticketSource']: '',
                    ['clientName']: '',
                }));
            }
        }
        
        validateField(fieldName, value, errors);
    };
    const handleSubmit = async(e) => {
        e.preventDefault();

        /** TO AVOID FORM VALIDATION CHECK ON DATE PICKER SUBMIT ACTION */
        const dropdown = document.querySelector('.task-datepicker .dropdown');
        const computedStyle = window.getComputedStyle(dropdown);
        const isDropdownVisible = computedStyle.display === 'block';
        if (isDropdownVisible) {
            return false;
        }
        /** END */


        // Validate all fields before submitting
        const validationErrors = {};
        for (const key in formData) {
            validateField(key, formData[key], validationErrors);
        }

        // Check if there are any validation errors
        const hasErrors = Object.values(validationErrors).some((error) => !!error);

        if (hasErrors) {
            // If there are validation errors, do not proceed with the form submission
            console.log('Form has validation errors:', validationErrors);
            return;
        }
    
        try{
            // Perform form submission logic here
            setFormSubmitted(true);
            setshowLoading(true);
            const params = {
                work_id: (tempData? tempData.work_id : ""),
                date: formData.taskDate,                
                task_type: formData.taskType[0].id,
                tool: formData.toolProjectName[0].id,
                task: formData.taskName,
                comments: formData.description,
                ticket_id: formData.ticketId,
                ticket_system: formData.ticketSource,
                status: formData.status[0].id,
                hours_spent: formData.hoursSpend,
                client: formData.clientName
            }
            const res = await saveTask(params);
            if (res.payload.status) {
                dispatch(
                  showToast({ message: res.payload.message, variant: "success" })
                );
                setshowLoading(false);
                // getTaskList();
                getTaskListByDate(`${'from_date='+ formatDateToYYYYMMDD(startDate) + '&to_date='+formatDateToYYYYMMDD(endDate)}`);
            } else {
                dispatch(
                  showToast({ message: res.payload.message, variant: "danger" })
                );
                setshowLoading(false);
            }
        }catch (error) {
            console.error("Error during form submission:", error);
        } finally {
            // Reset form-related states
            setFormSubmitted(false);
            setShowModalPopup(false);
            setTempData("");
            resetForm();
            setErrors({});
        }
           
    };

    useEffect(() => {
        if (auth && auth.details && auth.details.emailId) {
            const userEmail = auth.details.emailId.toLowerCase();
            getTaskList();
            getTaskListByDate(`${'from_date='+ formatDateToYYYYMMDD(startDate) + '&to_date='+formatDateToYYYYMMDD(endDate)}`);
        }
    }, [auth]);

    const taskTypeOption = [{
        id: "Tool",
        name: "Tool"
    },{
        id: "Project",
        name: "Project"
    },{
        id: "Other",
        name: "Other"
    }];    
    const toolOption = toolsList.data.map((val)=>{
        return {
            id: val,
            name: val
        };
    })
    const projectOption = projectsList.data.map((val)=>{
        return {
            id: val,
            name: val
        };
    })
    const statusList = ['N/A','To-Do','Inprogress','Pending','Completed'];
    const statusOption = statusList.map((val)=>{
        return {
            id: val,
            name: val
        };
    })
    

    /** GET TASK DETAILED INFO */
    const showDetailInfo = (e) => {
    };

    const handleApplyFilter = (e)=>{
        setStartDate(e[0].startDate);
        setEndDate(e[0].endDate);
        getTaskListByDate(`${'from_date='+ formatDateToYYYYMMDD(e[0].startDate) + '&to_date='+formatDateToYYYYMMDD(e[0].endDate)}`);
    }

    /** GET UPDATES SORTING VALUES */
    useEffect(() => {}, [sorting]);

    /** USED TO HANDLE SORTING CHANGES */
    const handleSortingChange = (columnId, newSorting) => {
        const columnIndex = newSorting.findIndex((sort) => sort.id === columnId);
        newSorting.unshift(newSorting.splice(columnIndex, 1)[0]);
        setSorting(newSorting);
    };

    return(
        <>
        <div className="dailyProgress">
            <div className="dailyProgress_header">
                <div>
                    <p> Work Progress </p>
                    {/* <p className="week-info">{formatDateRange(startOfWeek, endOfWeek)}</p> */}
                </div>
                <div className="left-panel">
                    {/* <span className="icon-ms-excel"></span> */}
                    <DateRangePicker startDate={startDate} endDate={endDate} handleApplyFilter={handleApplyFilter}/>
                    
                    {/* <span className="icon-file-code"></span> */}
                    <button className="add-task" onClick={()=>handleTaskUpdate()}>Add Task</button>
                </div>
            </div>

            <div className="dailyProgress_body">
                <div className="dailyProgress_body_table-container">
                    { taskList?.data && (
                        <Table
                        columns={columns}
                        columnData={taskList?.data}
                        getDatas={showDetailInfo}
                        onSortingChange={handleSortingChange}
                        sorting={sorting}
                        setSorting={setSorting}
                        />
                    )}
                    
                </div>
            </div>
        </div>

        {
            showModalPopup && (
                <PopupModal
                    closeModal={closeModal}
                    headerText={
                        (tempData.work_id ? "Edit Task": "Add New Task")
                    }
                    children={
                        <div className="add-task-form" >
                            <div className="add-task-form--flex">
                                <div className="add-task-form--flex-col">                                    
                                    <label>Task Date<sup>*</sup></label>
                                    {/* <input type="date" className="text-field" value={formData?.taskDate}
                                        onChange={(e) => {console.log(e); handleInputChange('taskDate', e.target.value) }}
                                    /> */}
                                    <PickerDate onChange={(e) => handleInputChange('taskDate', e)} 
                                        maskClosable="true" 
                                        minDate={ minDate } 
                                        maxDate={maxDate} 
                                        value={ (formData?.taskDate) ? new Date(formData?.taskDate) : null }
                                        placeholder="Task Date"
                                        className="text-field task-datepicker"
                                        dateFormat="YYYY-MM-DD"
                                        textCancel="Cancel"
                                        textApply="Apply"
                                    />
                                    {errors.taskDate && <span className="error-msg">{errors.taskDate}</span>}
                                </div>
                                <div className="add-task-form--flex-col">                                    
                                    <label>Task Type<sup>*</sup></label>
                                    <SelectDropDown
                                        multi={false}
                                        options={ (auth.details?.employee_category=="Support")? taskTypeOption.filter((n) => n.id != "Project") : taskTypeOption}
                                        labelField="name"
                                        valueField="id"
                                        values={formData?.taskType}
                                        searchable={false}
                                        onChange={(e) => handleInputChange('taskType', e)}
                                        placeholder={"Select task type"}
                                        nestedList={false}
                                        disabled={taskTypeOption.length === 0 ? true : false}
                                    />
                                    {errors.taskType && <span className="error-msg">{errors.taskType}</span>}
                                </div>
                                <div className="add-task-form--flex-col">                                    
                                    <label>
                                        {(formData.taskType && formData.taskType[0] && formData.taskType[0].id == "Tool")? 'Tool Name': (formData.taskType && formData.taskType[0] && formData.taskType[0].id == "Project")? 'Project Name' : 'Task Name'}  
                                        <sup>*</sup>
                                    </label>
                                    
                                    { (formData.taskType && formData.taskType[0] && formData.taskType[0].id && (formData.taskType[0].id == "Tool" || (formData.taskType[0].id == "Project"))) && (
                                        <>
                                        <SelectDropDown
                                            multi={false}
                                            options={ (formData.taskType[0].id == "Tool")? toolOption : projectOption}
                                            labelField="name"
                                            valueField="id"
                                            values={formData.toolProjectName}
                                            searchable={false}
                                            onChange={(e) => handleInputChange('toolProjectName', e)}
                                            placeholder={`Select ${(formData?.taskType[0].id == "Tool")? 'Tool': 'Project'} name`}
                                            nestedList={false}
                                            disabled={ ((formData.taskType[0].id == "Tool") && toolOption.length === 0 ? true : false) ||
                                            ((formData.taskType[0].id == "Project") && projectOption.length === 0 ? true : false) }
                                        />
                                        {errors.toolProjectName && <span className="error-msg">{errors.toolProjectName}</span>}
                                        </>
                                    ) || (
                                        <>
                                        <input type="text" className="text-field" value={formData.taskName}
                                            onChange={(e) => handleInputChange('taskName', e.target.value)} placeholder="Enter task name"
                                        />
                                        {errors.taskName && <span className="error-msg">{errors.taskName}</span>}
                                        </>
                                    )}
                                    
                                </div>                               
                            </div>
                            {
                                (formData.taskType && formData.taskType[0] && formData.taskType[0].id=="Tool") && (
                                    <div className="add-task-form--flex">
                                        <div className="add-task-form--flex-col">                                    
                                            <label>
                                                Ticket ID
                                                <sup>*</sup>
                                            </label>                                                                                    
                                            <input type="text" className="text-field" value={formData.ticketId}
                                                onChange={(e) => handleInputChange('ticketId', e.target.value)} placeholder="Enter ticket id"
                                            />
                                            {errors.ticketId && <span className="error-msg">{errors.ticketId}</span>}
                                        </div>
                                        <div className="add-task-form--flex-col">                                    
                                            <label>
                                                Ticket Source
                                                <sup>*</sup>
                                            </label>                                                                                    
                                            <input type="text" className="text-field" value={formData.ticketSource}
                                                onChange={(e) => handleInputChange('ticketSource', e.target.value)} placeholder="Enter ticket source"
                                            />
                                            {errors.ticketSource && <span className="error-msg">{errors.ticketSource}</span>}
                                        </div>
                                        <div className="add-task-form--flex-col">                                    
                                            <label>
                                                Client Name
                                                <sup>*</sup>
                                            </label>                                                                                    
                                            <input type="text" className="text-field" value={formData.clientName}
                                                onChange={(e) => handleInputChange('clientName', e.target.value)} placeholder="Enter client name"
                                            />
                                            {errors.clientName && <span className="error-msg">{errors.clientName}</span>}
                                        </div>
                                        
                                    </div>
                                )
                            }
                            <div className="add-task-form--flex">                                
                                <div className="add-task-form--flex-col">                                    
                                    <label>Status<sup>*</sup></label>
                                    <SelectDropDown
                                        multi={false}
                                        options={statusOption}
                                        labelField="name"
                                        valueField="id"
                                        values={formData.status}
                                        searchable={false}
                                        onChange={(e) => handleInputChange('status', e)}
                                        placeholder={"Select status"}
                                        className=""
                                        nestedList={false}
                                        disabled={statusOption.length === 0 ? true : false}
                                    />
                                    {errors.status && <span className="error-msg">{errors.status}</span>}
                                </div>
                                <div className="add-task-form--flex-col">                                    
                                    <label>Hours Spend<sup>*</sup></label>
                                    <input tye="text" className="text-field" placeholder="Enter Hours" value={formData.hoursSpend}
                                        onChange={(e) => handleInputChange('hoursSpend', e.target.value)}
                                    />
                                    {errors.hoursSpend && <span className="error-msg">{errors.hoursSpend}</span>}
                                </div>
                            </div>
                            { (formData.taskType && formData.taskType[0] && (formData?.taskType[0].id == "Tool" || formData?.taskType[0].id == "Project")) && (
                                <div className="add-task-form--flex-col w-100">                                    
                                    <label>Task Name<sup>*</sup></label>
                                    <input type="text" className="text-field" value={formData.taskName}
                                        onChange={(e) => handleInputChange('taskName', e.target.value)} placeholder="Enter task name"
                                    />
                                    {errors.taskName && <span className="error-msg">{errors.taskName}</span>}
                                </div>
                            )}
                            <div className="add-task-form--flex-col w-100">                                    
                                <label>Description<sup>*</sup></label>
                                <textarea className="text-field" value={formData.description} placeholder='Enter task detail'
                                    onChange={(e) => handleInputChange('description', e.target.value)}
                                />
                                {errors.description && <span className="error-msg">{errors.description}</span>}
                            </div>
                            <div className="flex-btn">
                                <button onClick={closeModal} className="cancel-btn">
                                    Cancel
                                </button>
                                <button className={`add-btn ${showLoading ? "loading" : ""}`} onClick={handleSubmit}>
                                    {
                                    (tempData.work_id && 
                                    <>{showLoading ? "Updating" : "Update"}</>) || 
                                    <>{showLoading ? "Adding" : "Add"}</>
                                    }
                                </button>
                            </div>
                        </div>
                    }
                    customClass={"add-task"}
                    />
            )
        }

        {deletePopup && (
            <PopupModal
            closeModal={closeModal}
            headerText={""}
            children={
                <div className="archive-message-body">
                    <p className="archive-message">
                        Your report is not recorded 
                        <br />
                        <span>Do you want to continue?</span>
                    </p>
                    <div className="flex-disp">
                        <button className="cancel" onClick={closeModal} tabIndex={1} onKeyDown={closeModal} >
                        Cancel
                        </button>
                        <button className="delete" onClick={handleDeleteBoard} tabIndex={1} onKeyDown={handleDeleteBoard} >
                        Delete
                        </button>
                    </div>
                </div>
            }
            customClass={"archive-timesheet-column"}
            />
        )}
        </>
    )
}
export default DailyProgress;