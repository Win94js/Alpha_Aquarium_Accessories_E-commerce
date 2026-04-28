import { expect } from 'chai';
import sinon from 'sinon';
import {productModel} from '../../modals/Product.js'; // path မှန်အောင် ပြင်ပါ
import {categoryModel} from '../../modals/Category.js';
import { createProduct, deleteProduct,updateProduct,getProducts   } from '../../controller/product.js';

describe('Product Controller - createProduct Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = {
            body: {
                pName: "iPhone 15",
                pCategory: "cat123",
                pSalePrice: "999"
            }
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

    it('if product name is missing call next(err) with 400', async () => {
        req.body.pName = "";

        await createProduct(req, res, next);

        expect(next.calledOnce).to.be.true;
        expect(next.firstCall.args[0].errors.pName).to.equal("Product name required");
    });

    it('if category not found return 404', async () => {

        sinon.stub(categoryModel, 'findById').resolves(null);

        await createProduct(req, res, next);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Category not found");
    });

    it('if create product successfully return 201', async () => {

        sinon.stub(categoryModel, 'findById').resolves({ _id: 'cat123' });


        const mockProduct = { pName: "iPhone 15", pCategory: "cat123" };
        sinon.stub(productModel, 'create').resolves(mockProduct);

        await createProduct(req, res, next);

        expect(res.status.calledWith(201)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Product created");
    });
});

describe('Product Controller - deleteProduct Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = { params: { id: 'prod123' } };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis()
        };
        next = sinon.spy();
    });

    afterEach(() => {
        sinon.restore();
    });

    it('if product to delete is not found return 404', async () => {
        // findByIdAndDelete က null ပြန်ပေးတယ်လို့ mock လုပ်ခြင်း
        sinon.stub(productModel, 'findByIdAndDelete').resolves(null);

        await deleteProduct(req, res, next);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Product not found");
    });

    it('if delete product successfully return 200', async () => {
        // product ရှိတယ်၊ ဖျက်လိုက်ပြီလို့ mock လုပ်ခြင်း
        sinon.stub(productModel, 'findByIdAndDelete').resolves({ _id: 'prod123' });

        await deleteProduct(req, res, next);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Product deleted");
    });
});

describe('Product Controller - updateProduct Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = {
            params: { id: 'prod123' },
            body: { pName: "Updated iPhone", pStatus: true }
        };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis()
        };
        next = sinon.spy();
    });

    afterEach(() => {
        sinon.restore();
    });

    it('if category not found during update return 404', async () => {
        req.body.pCategory = "invalidCat";

        sinon.stub(categoryModel, 'findById').resolves(null);

        await updateProduct(req, res, next);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Category not found");
    });

    it('if product to update is not found return 404', async () => {

        sinon.stub(productModel, 'findByIdAndUpdate').resolves(null);

        await updateProduct(req, res, next);

        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Product not found");
    });

    it('if update product successfully return 200', async () => {
        const mockUpdatedProduct = { _id: 'prod123', pName: "Updated iPhone" };

        sinon.stub(productModel, 'findByIdAndUpdate').resolves(mockUpdatedProduct);

        await updateProduct(req, res, next);

        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Product updated");
        expect(res.json.getCall(0).args[0].product.pName).to.equal("Updated iPhone");
    });
});

describe('Product Controller - getProducts Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = {
            query: {
                page: "1",
                limit: "10",
                search: "iphone"
            }
        };
        res = {
            status: sinon.stub().returnsThis(),
            json: sinon.stub().returnsThis()
        };
        next = sinon.spy();
    });

    afterEach(() => {
        sinon.restore();
    });

    it('if get products successfully return 200 with pagination', async () => {
        const mockProducts = [
            { _id: 'p1', pName: 'iPhone 13' },
            { _id: 'p2', pName: 'iPhone 14' }
        ];


        const findStub = {
            sort: sinon.stub().returnsThis(),
            skip: sinon.stub().returnsThis(),
            limit: sinon.stub().returnsThis(),
            populate: sinon.stub().resolves(mockProducts)
        };
        sinon.stub(productModel, 'find').returns(findStub);


        sinon.stub(productModel, 'countDocuments').resolves(2);

        await getProducts(req, res, next);

        expect(res.status.calledWith(200)).to.be.true;
        const response = res.json.getCall(0).args[0];
        expect(response.message).to.equal("Products retrieved");
        expect(response.products).to.have.lengthOf(2);
        expect(response.pagination.total).to.equal(2);
    });

    it('if error occur call next(err)', async () => {

        sinon.stub(productModel, 'find').throws(new Error("Database Error"));

        await getProducts(req, res, next);

        expect(next.calledOnce).to.be.true;
    });
});
