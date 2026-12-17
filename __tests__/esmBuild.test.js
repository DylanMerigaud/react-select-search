import SelectSearch, { useSelect } from '../dist/esm/index';

test('ESM build exports the component and the hook', () => {
    expect(typeof SelectSearch.render).toBe('function');
    expect(typeof useSelect).toBe('function');
});
