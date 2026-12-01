import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';

import { SortingService } from './sorting-service';

describe('SortingService', () => {
  let service: SortingService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SortingService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('stores the selected header dataset id', () => {
    service.openSortingDialog('name', new DOMRect(12, 20, 100, 24));

    expect(service.taskService.sortBy()).toBe('name');
    expect(service.isSortingActive()).toBe(true);
    expect(service.dialogPosition()).toEqual({ left: 12, top: 44 });
  });

  it('tracks the applied column and reapplies the same direction to another column', () => {
    const getTask = vi.spyOn(service.taskService, 'getTask').mockResolvedValue(undefined);
    const button = document.createElement('button');
    button.dataset['id'] = 'asc';
    button.addEventListener('click', (event) => service.sortBy(event));

    service.taskService.sortBy.set('name');
    button.click();
    expect(service.appliedSortColumn()).toBe('name');
    expect(getTask).toHaveBeenCalledTimes(1);

    service.taskService.sortBy.set('creator.name');
    button.click();
    expect(service.appliedSortColumn()).toBe('creator.name');
    expect(getTask).toHaveBeenCalledTimes(2);
  });
});
