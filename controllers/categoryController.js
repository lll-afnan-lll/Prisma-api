const prisma = require("../lib/prisma")

exports.createCategory = async (req, res) => {
    const { name } = req.body
    try {
        const category = await prisma.category.create({
            data: { name }
        })
        res.status(201).json(category)
    } catch (error) {
        console.error("Error creating Category:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

// GET http://localhost:3000/books
exports.getCategories = async (req, res) => {
    try {
        const categories = await prisma.category.findMany()
        res.json(categories)
    } catch (error) {
        console.error("Error fetching category:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

// GET http://localhost:3000/books/3
exports.getCategoryById = async (req, res) => {
    const { id } = req.params
    try {
        const category = await prisma.category.findUnique({
            where: { id: Number(id) }
        })
        if (!category) {
            return res.status(404).json({ error: "Category not found" })
        }
        res.json(categoryk)
    } catch (error) {
        console.error("Error fetching categories:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}