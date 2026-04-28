import { expect } from 'chai';
import sinon from 'sinon';
import { cartModel } from '../../modals/Cart.js';
import { productCartModel } from '../../modals/ProductCart.js';
import { productModel } from '../../modals/Product.js';
import { getCart, addCartItem, clearCart } from '../../controller/cart.js';

describe('Cart Controller - Cart Logic Test', () => {
    let req, res, next;

    beforeEach(() => {
        req = {
            body: {},
            params: {},
            user: { id: 'user123' }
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

        // --- getCart Tests ---
        it('if get cart successfully return 200', async () => {
            const mockCart = { _id: 'cart123', total_price: 100, toObject: () => ({ _id: 'cart123' }) };
            sinon.stub(cartModel, 'findOne').resolves(mockCart);

            const findStub = { populate: sinon.stub().resolves([]) };
            sinon.stub(productCartModel, 'find').returns(findStub);

            await getCart(req, res, next);
            expect(res.status.calledWith(200)).to.be.true;
            // [0] ထည့်ပေးရပါမယ်
            expect(res.json.getCall(0).args[0].message).to.equal("Cart retrieved");
        });

        // --- addCartItem Tests ---
        it('if product id is missing return 400', async () => {
            req.body = { quantity: 1 };
            await addCartItem(req, res, next);
            expect(res.status.calledWith(400)).to.be.true;
            expect(res.json.getCall(0).args[0].message).to.equal("Product id required");
        });

        it('if product quantity is insufficient return 400', async () => {
            req.body = { productId: 'p1', quantity: 10 };
            sinon.stub(productModel, 'findById').resolves({ _id: 'p1', pQuantity: 5, pSalePrice: "100" });
            sinon.stub(cartModel, 'findOne').resolves({ _id: 'cart123' });
            sinon.stub(productCartModel, 'findOne').resolves(null);

            await addCartItem(req, res, next);
            expect(res.status.calledWith(400)).to.be.true;
            expect(res.json.getCall(0).args[0].message).to.equal("Insufficient product quantity");
        });

        it('if add item to cart successfully return 201', async () => {
            req.body = { productId: 'p1', quantity: 1 };
            sinon.stub(productModel, 'findById').resolves({ _id: 'p1', pQuantity: 10, pSalePrice: "100" });
            sinon.stub(cartModel, 'findOne').resolves({ _id: 'cart123' });
            sinon.stub(productCartModel, 'findOne').resolves(null);
            sinon.stub(productCartModel, 'create').resolves({});
            sinon.stub(productCartModel, 'find').resolves([{ quantity: 1, price: 100 }]);
            sinon.stub(cartModel, 'findByIdAndUpdate').resolves({});

            await addCartItem(req, res, next);
            expect(res.status.calledWith(201)).to.be.true;
            expect(res.json.getCall(0).args[0].message).to.equal("Item added to cart");
        });

        // --- clearCart Tests ---
        it('if clear cart successfully return 200', async () => {
            sinon.stub(cartModel, 'findOne').resolves({ _id: 'cart123' });
            sinon.stub(productCartModel, 'deleteMany').resolves({});
            sinon.stub(cartModel, 'findByIdAndUpdate').resolves({});

            await clearCart(req, res, next);
            expect(res.status.calledWith(200)).to.be.true;
            expect(res.json.getCall(0).args[0].message).to.equal("Cart cleared");
        });

});
