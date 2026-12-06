// This file contains the controller functions for handling employee-related operations
const Employee = require("../models/employee");
const mongoose = require("mongoose");

const {
    uploadImage,
    deleteImage
} = require('../utils/imageStorage');

// Get all employees belonging to the logged-in user
const getEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find({
      created_by: req.user.userId,
    });

    return res.status(200).json(employees);
  } catch (error) {
    return next(error);
  }
};

// Add new employee with optional profile picture
const addEmployee = async (req, res, next) => {
    let uploadedImage = null;

    try {
        const {
            first_name,
            last_name,
            email,
            gender,
            salary,
            department,
            position,
            date_of_joining
        } = req.body;

        // Upload profile picture if provided
        if (req.file) {
            uploadedImage = await uploadImage(req.file);
        }

        const employee = await Employee.create({
            first_name,
            last_name,
            email,
            gender,
            salary,
            department,
            position,
            date_of_joining,
            created_by: req.user.userId,
            ...(uploadedImage || {})
        });

        return res.status(201).json({
            message: 'Employee created successfully',
            employee
        });

    } catch (error) {
        // Remove uploaded image if employee creation fails
        if (uploadedImage) {
            await deleteImage(uploadedImage.profile_picture_id);
        }

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Employee email already exists'
            });
        }

        if (
            error.name === 'ValidationError' ||
            error.name === 'CastError'
        ) {
            return res.status(400).json({
                message: 'Invalid employee data'
            });
        }

        return next(error);
    }
};

// Get employee by ID
const getEmployeeById = async (req, res, next) => {
  try {
    const { eid } = req.params;

    if (!mongoose.isValidObjectId(eid)) {
      return res.status(400).json({
        message: "Invalid employee ID",
      });
    }

    const employee = await Employee.findOne({
      _id: eid,
      created_by: req.user.userId,
    });

    if (!employee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    return res.status(200).json(employee);
  } catch (error) {
    return next(error);
  }
};

// Update/Edit employee and profile picture
const updateEmployee = async (req, res, next) => {
    let uploadedImage = null;

    try {
        const { eid } = req.params;

        if (!mongoose.isValidObjectId(eid)) {
            return res.status(400).json({
                message: 'Invalid employee ID'
            });
        }

        // Verify ownership before uploading any image
        const existingEmployee = await Employee.findOne({
            _id: eid,
            created_by: req.user.userId
        });

        if (!existingEmployee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        const allowedFields = [
            'first_name',
            'last_name',
            'email',
            'gender',
            'salary',
            'department',
            'position',
            'date_of_joining'
        ];

        const updates = {};

        for (const field of allowedFields) {
            if (req.body?.[field] !== undefined) {
                updates[field] = req.body[field];
            }
        }

        // Upload replacement profile picture
        if (req.file) {
            uploadedImage = await uploadImage(req.file);

            updates.profile_picture =
                uploadedImage.profile_picture;

            updates.profile_picture_id =
                uploadedImage.profile_picture_id;
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: 'No valid fields provided for update'
            });
        }

        const employee = await Employee.findOneAndUpdate(
            {
                _id: eid,
                created_by: req.user.userId
            },
            { $set: updates },
            {
                new: true,
                runValidators: true
            }
        );

        if (!employee) {
            if (uploadedImage) {
                await deleteImage(
                    uploadedImage.profile_picture_id
                );
            }

            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        // Remove previous picture after successful update
        if (uploadedImage && existingEmployee.profile_picture_id) {
            await deleteImage(
                existingEmployee.profile_picture_id
            );
        }

        return res.status(200).json({
            message: 'Employee updated successfully',
            employee
        });

    } catch (error) {
        if (uploadedImage) {
            await deleteImage(uploadedImage.profile_picture_id);
        }

        if (error.code === 11000) {
            return res.status(409).json({
                message: 'Employee email already exists'
            });
        }

        if (
            error.name === 'ValidationError' ||
            error.name === 'CastError'
        ) {
            return res.status(400).json({
                message: 'Invalid employee data'
            });
        }

        return next(error);
    }
};

// Delete employee and picture
const deleteEmployee = async (req, res, next) => {
    try {
        const { eid } = req.query;

        if (!mongoose.isValidObjectId(eid)) {
            return res.status(400).json({
                message: 'Invalid employee ID'
            });
        }

        const employee = await Employee.findOneAndDelete({
            _id: eid,
            created_by: req.user.userId
        });

        if (!employee) {
            return res.status(404).json({
                message: 'Employee not found'
            });
        }

        // Remove associated Cloudinary image
        await deleteImage(employee.profile_picture_id);

        return res.status(200).json({
            message: 'Employee deleted successfully'
        });

    } catch (error) {
        return next(error);
    }
};

// Search employees by department or position
const searchEmployees = async (req, res, next) => {
    try {
        const { department, position } = req.query;

        // Only search employees belonging to the logged-in user
        const filter = {
            created_by: req.user.userId
        };

        const searchConditions = [];

        // Escape special characters to prevent unsafe regex input
        const escapeRegex = (value) => {
            return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        };

        // Validate search parameters
        for (const [field, value] of Object.entries({
            department,
            position
        })) {
            if (value === undefined) {
                continue;
            }

            if (
                typeof value !== 'string' ||
                !value.trim() ||
                value.trim().length > 100
            ) {
                return res.status(400).json({
                    message: `Invalid ${field} search value`
                });
            }

            searchConditions.push({
                [field]: {
                    $regex: escapeRegex(value.trim()),
                    $options: 'i'
                }
            });
        }

        // Require at least one search parameter
        if (searchConditions.length === 0) {
            return res.status(400).json({
                message: 'Department or position is required'
            });
        }

        filter.$or = searchConditions;

        const employees = await Employee.find(filter);

        return res.status(200).json(employees);

    } catch (error) {
        return next(error);
    }
};

module.exports = {
  getEmployees,
  addEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  searchEmployees
};
