import { expect } from 'chai';
import sinon from 'sinon';
import { wishlistProductModel } from '../../modals/WishlistProduct.js';
import { productModel } from '../../modals/Product.js';
import { getWishlist, addWishlistItem, removeWishlistItem } from '../../controller/wishlist.js';

describe('Wishlist Controller - Wishlist Logic Test', () => {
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

        // --- get Wishlist Tests ---
        it('if get wishlist successfully return 200', async () => {
            const mockItems = [{ productId: 'p1', userId: 'user123' }];
            const findStub = {
                populate: sinon.stub().resolves(mockItems)
            };
            sinon.stub(wishlistProductModel, 'find').returns(findStub);

            await getWishlist(req, res, next);
            expect(res.status.calledWith(200)).to.be.true;
            // args[0] ထည့်ပြီး စစ်ပေးရပါမယ်
            expect(res.json.getCall(0).args[0].items).to.have.lengthOf(1);
        });

        // --- add Wishlist Item Tests ---
        it('if product id is missing return 400', async () => {
            req.body = {};
            await addWishlistItem(req, res, next);
            expect(res.status.calledWith(400)).to.be.true;
            expect(res.json.getCall(0).args[0].message).to.equal("Product id required");
        });

        it('if item already in wishlist return 200 with message', async () => {
            req.body = { productId: 'p1' };
            sinon.stub(productModel, 'findById').resolves({ _id: 'p1' });

            const mongoError = new Error("Duplicate Key");
            mongoError.code = 11000;
            sinon.stub(wishlistProductModel, 'create').throws(mongoError);

            await addWishlistItem(req, res, next);
            expect(res.status.calledWith(200)).to.be.true;
            expect(res.json.getCall(0).args[0].message).to.equal("Already in wishlist");
        });

        // --- remove Wishlist Item Tests ---
        it('if wishlist item to remove is not found return 404', async () => {
            req.params.productId = 'p1';
            sinon.stub(wishlistProductModel, 'findOneAndDelete').resolves(null);

            await removeWishlistItem(req, res, next);
            expect(res.status.calledWith(404)).to.be.true;
            expect(res.json.getCall(0).args[0].message).to.equal("Wishlist item not found");
        });

        it('if remove item successfully return 200', async () => {
            req.params.productId = 'p1';
            sinon.stub(wishlistProductModel, 'findOneAndDelete').resolves({ _id: 'item1' });

            await removeWishlistItem(req, res, next);
            expect(res.status.calledWith(200)).to.be.true;
            expect(res.json.getCall(0).args[0].message).to.equal("Removed from wishlist");
        });

});
