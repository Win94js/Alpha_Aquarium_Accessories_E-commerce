import { expect } from 'chai';
import sinon from 'sinon';
import { categoryModel } from '../../modals/Category.js';
import { postCategory, updateCategory, getAllCategory } from '../../controller/category.js'; // path ပြန်စစ်ပါ

describe(' Category Controller - Category Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = {
            body: {},
            params: {},
            query: {},
            user: { id: 'admin123' }
        };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis()
        };
        next = sinon.spy();
        sinon.stub(console, 'log');
    });

    afterEach(() => {
        sinon.restore();
    });

    // --- postCategory Tests ---
    it('if category name is missing call next(err) with 400', async () => {
        req.body = { cImage: "img.png" };
        await postCategory(req, res, next);
        expect(next.calledOnce).to.be.true;
        expect(next.firstCall.args[0].errors.cName).to.equal("Category Name Required!");
    });

    it('if create category successfully return 201', async () => {
        req.body = { cName: "Electronics" };
        sinon.stub(categoryModel, 'create').resolves(req.body);
        await postCategory(req, res, next);
        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("New Category Created");
    });

    // --- updateCategory Tests ---
    it('if update category successfully return 200', async () => {
        req.params.id = 'cat123';
        req.body = { cName: "New Name" };

        const mockUpdate = { _id: 'cat123', cName: "New Name" };
        const findUpdateStub = sinon.stub(categoryModel, 'findByIdAndUpdate');

        // populate chain ကို mock လုပ်ခြင်း
        findUpdateStub.returns({
            populate: sinon.stub().returns({
                populate: sinon.stub().resolves(mockUpdate)
            })
        });

        await updateCategory(req, res, next);
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Category updated successfully");
    });

    // --- getAllCategory Tests ---
    it('if get all categories successfully return 200', async () => {
        const mockCats = [{ cName: 'Cat 1' }, { cName: 'Cat 2' }];

        // find chain ကို mock လုပ်ခြင်း
        const findStub = {
            sort: sinon.stub().returnsThis(),
            skip: sinon.stub().returnsThis(),
            limit: sinon.stub().returnsThis(),
            populate: sinon.stub().returns({
                populate: sinon.stub().resolves(mockCats)
            })
        };

        sinon.stub(categoryModel, 'find').returns(findStub);
        sinon.stub(categoryModel, 'countDocuments').resolves(2);

        await getAllCategory(req, res, next);
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.getCall(0).args[0].categories).to.have.lengthOf(2);
    });
});
