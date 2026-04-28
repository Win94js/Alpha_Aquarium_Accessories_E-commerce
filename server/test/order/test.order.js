import { expect } from 'chai';
import sinon from 'sinon';
import { orderModel } from '../../modals/Order.js';
import { cartModel } from '../../modals/Cart.js';
import { productModel } from '../../modals/Product.js';
import { productCartModel } from '../../modals/ProductCart.js';
import { productOrderModel } from '../../modals/ProductOrder.js';
import { createOrderFromCart, getOrders, updateOrderStatus } from '../../controller/order.js'; // path ပြန်စစ်ပါ

describe('Order Controller - Order Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = {
            body: {},
            params: {},
            user: { id: 'user123', userRole: 1, permissions: [] }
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

    // --- createOrderFromCart Tests ---
    it('if cart is not found return 404', async () => {
        sinon.stub(cartModel, 'findOne').resolves(null);
        await createOrderFromCart(req, res, next);
        expect(res.status.calledWith(404)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Cart not found");
    });

    it('if product quantity is insufficient return 400', async () => {
        // 1. Cart ရှိတယ်လို့ပြမယ်
        sinon.stub(cartModel, 'findOne').resolves({ _id: 'cart123', user_id: 'user123' });
        // 2. Cart ထဲမှာ item ၁ ခုရှိတယ် (Qty: 5)
        sinon.stub(productCartModel, 'find').resolves([{ product_id: 'p1', quantity: 5, price: 100 }]);
        // 3. ဒါပေမယ့် stock မှာ ၂ ခုပဲရှိတယ်
        const findStub = { select: sinon.stub().resolves([{ _id: 'p1', pQuantity: 2 }]) };
        sinon.stub(productModel, 'find').returns(findStub);
        // 4. Update total mock
        sinon.stub(cartModel, 'findByIdAndUpdate').resolves({});

        await createOrderFromCart(req, res, next);
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Insufficient product quantity");
    });

    // --- updateOrderStatus Tests ---
    it('if permission denied return 403', async () => {
        req.user = { userRole: 4, permissions: [] }; // Normal User (No permission)
        await updateOrderStatus(req, res, next);
        expect(res.status.calledWith(403)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Permission denied");
    });

    it('if status is invalid return 400', async () => {
        req.user = { userRole: 1 }; // Admin
        req.body = { status: "wrong-status" };
        await updateOrderStatus(req, res, next);
        expect(res.status.calledWith(400)).to.be.true;
        expect(res.json.getCall(0).args[0].message).to.equal("Invalid status");
    });

    // --- getOrders Tests ---
    it('if get orders successfully return 200', async () => {
        const mockOrders = [{ _id: 'o1', total: 500 }];
        const findStub = {
            sort: sinon.stub().returnsThis(),
            populate: sinon.stub().returns({
                populate: sinon.stub().resolves(mockOrders)
            })
        };
        sinon.stub(orderModel, 'find').returns(findStub);

        await getOrders(req, res, next);
        expect(res.status.calledWith(200)).to.be.true;
        expect(res.json.getCall(0).args[0].orders).to.have.lengthOf(1);
    });
});
