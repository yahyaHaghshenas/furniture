import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CategoryService } from '../../services/category.service';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.css'
})
export class CategoriesComponent implements OnInit {

  categories: any[] = [];
  newCategoryName = '';

  editingId: string | null = null;
  editingName = '';

  constructor(
    private categoryService: CategoryService,
    private dialog: MatDialog,
  ) { }

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getCategories().subscribe({
      next: (categories) => this.categories = categories,
      error: (error) => console.error('Error loading categories:', error),
    });
  }

  addCategory(): void {
    const name = this.newCategoryName.trim();
    if (!name) {
      return;
    }
    this.categoryService.createCategory({ name }).subscribe({
      next: () => {
        this.newCategoryName = '';
        this.loadCategories();
      },
      error: (error) => console.error('Error creating category:', error),
    });
  }

  startEdit(category: any): void {
    this.editingId = category._id;
    this.editingName = category.name;
  }

  cancelEdit(): void {
    this.editingId = null;
    this.editingName = '';
  }

  saveEdit(category: any): void {
    const name = this.editingName.trim();
    if (!name) {
      return;
    }
    this.categoryService.updateCategory(category._id, { name }).subscribe({
      next: () => {
        this.cancelEdit();
        this.loadCategories();
      },
      error: (error) => console.error('Error updating category:', error),
    });
  }

  deleteCategory(category: any): void {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      data: {
        title: 'Delete category',
        message: `Delete "${category.name}"? Products in this category will keep their category label until reassigned.`,
      },
    });
    dialogRef.afterClosed().subscribe((confirmed) => {
      if (!confirmed) {
        return;
      }
      this.categoryService.deleteCategory(category._id).subscribe({
        next: () => this.loadCategories(),
        error: (error) => console.error('Error deleting category:', error),
      });
    });
  }
}
