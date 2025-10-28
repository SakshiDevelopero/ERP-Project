const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const adminAuth = require('../middleware/adminAuth');

// Import all models
const { 
  BloodGroup, 
  Category, 
  City, 
  Gender, 
  MaritalStatus, 
  MotherTongue, 
  Religion,
  State,
  Taluka,
  Semester  
} = require('../models/MasterData');

// Helper function to handle CRUD operations for any model
const createCrudRoutes = (router, path, Model, singularName) => {
  // GET all 
  router.get(`/${path}`, adminAuth, async (req, res) => {
    try {
      const items = await Model.find().sort('displayOrder');
      res.json({ success: true, [path]: items });
    } catch (err) {
      console.error(`Error fetching ${path}:`, err);
      res.status(500).json({ 
        success: false, 
        message: err.message || `Error fetching ${path}`
      });
    }
  });

  // GET by ID
  router.get(`/${path}/:id`, async (req, res) => {
    try {
      const item = await Model.findById(req.params.id);
      if (!item) {
        return res.status(404).json({ success: false, message: `${singularName} not found` });
      }
      res.json({ success: true, [singularName]: item });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error' });
    }
  });

  // POST - create new
  router.post(`/${path}`, adminAuth, async (req, res) => {
    try {
      const item = new Model(req.body);
      await item.save();
      res.status(201).json({ success: true, [singularName]: item });
    } catch (err) {
      console.error(`Error creating ${singularName}:`, err);
      res.status(400).json({ 
        success: false, 
        message: err.message || `Error creating ${singularName}`
      });
    }
  });

  // PUT - update existing
  router.put(`/${path}/:id`, adminAuth, async (req, res) => {
    try {
      const item = await Model.findByIdAndUpdate(
        req.params.id,
        { ...req.body, updatedAt: new Date() },
        { new: true, runValidators: true }
      );
      
      if (!item) {
        return res.status(404).json({ 
          success: false, 
          message: `${singularName} not found` 
        });
      }
      
      res.json({ success: true, [singularName]: item });
    } catch (err) {
      console.error(`Error updating ${singularName}:`, err);
      res.status(500).json({ 
        success: false, 
        message: err.message || `Error updating ${singularName}`
      });
    }
  });

  // DELETE
  router.delete(`/${path}/:id`, async (req, res) => {
    try {
      const item = await Model.findByIdAndDelete(req.params.id);
      if (!item) {
        return res.status(404).json({ success: false, message: `${singularName} not found` });
      }
      res.json({ success: true, message: `${singularName} deleted successfully` });
    } catch (err) {
      res.status(500).json({ success: false, message: 'Server error' });
    }
  });
};

// Create routes for each master data type
createCrudRoutes(router, 'bloodgroups', BloodGroup, 'bloodGroup');
createCrudRoutes(router, 'categories', Category, 'category');
createCrudRoutes(router, 'cities', City, 'city');
createCrudRoutes(router, 'genders', Gender, 'gender');
createCrudRoutes(router, 'maritalstatuses', MaritalStatus, 'maritalStatus');
createCrudRoutes(router, 'mothertongues', MotherTongue, 'motherTongue');
createCrudRoutes(router, 'religions', Religion, 'religion');
createCrudRoutes(router, 'states', State, 'state');
createCrudRoutes(router, 'talukas', Taluka, 'taluka');
createCrudRoutes(router, 'semesters', Semester, 'semester');

// Update a category by ID
router.put('/categories/:id', async (req, res) => {
  try {
    const { fullName, shortName, printName, displayOrder, description, status } = req.body;
    
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid category ID format' 
      });
    }
    
    const updatedCategory = await Category.findByIdAndUpdate(
      req.params.id,
      { 
        fullName, 
        shortName, 
        printName, 
        displayOrder: Number(displayOrder), 
        description, 
        status 
      },
      { new: true, runValidators: true }
    );
    
    if (!updatedCategory) {
      return res.status(404).json({ success: false, message: 'Category not found' });
    }
    
    res.json({ success: true, category: updatedCategory });
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Error updating category' 
    });
  }
});

module.exports = router;