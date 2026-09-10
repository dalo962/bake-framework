package com.soluvis.bake.api.cme.cart.skill;

import com.soluvis.bake.api.cme.cart.SkillCart;
import com.soluvis.bake.api.cme.cart.skill.vo.SkillToCart;
import com.soluvis.bake.api.cme.cart.skill.vo.SkillToCartRequest;
import com.soluvis.bake.api.cme.common.CommonService;
import com.soluvis.bake.api.cme.common.vo.ObjectToObject;
import com.soluvis.bake.api.cme.skill.Skill;
import com.soluvis.bake.core.common.ResponseTemplate;
import com.soluvis.bake.core.util.SessionUtils;
import lombok.RequiredArgsConstructor;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class SkillToCartService {
    private final static Logger logger = LoggerFactory.getLogger(SkillToCartService.class);

	private final SkillToCartMapper skillToCartMapper;
    private final CommonService commonService;
	private final SessionUtils sessionUtils;

    public ResponseTemplate searchSkillToCart(Long dbid){
        ResponseTemplate rt = new ResponseTemplate();
        List<Skill> search = skillToCartMapper.selectSkillToCartById(dbid);

        rt.setList(search);
        return rt;
	}

    public List<Skill> searchSkillToCart(List<SkillCart> cartList){
        return  skillToCartMapper.selectSkillToCartByCartList(cartList);
	}

    @Transactional
    public ResponseTemplate saveSkillToCart(SkillToCartRequest params) {
        String userCd = sessionUtils.getUserCd();
        ResponseTemplate rt = new ResponseTemplate();

        List<Skill> skillList = params.getSkillList();
        long cartId = params.getCartId();

        int executeCnt = 0;
        for (Skill skill : skillList) {

            SkillToCart skillToCart = new SkillToCart();
            skillToCart.setCartDbid(cartId);
            skillToCart.setSkillDbid(skill.getDbid());
            skillToCart.setSkillLevel(skill.getLevel());
            if(skill.getCreated()) {
                executeCnt += skillToCartMapper.insertSkillToCart(skillToCart, userCd);
            } else if(skill.getDeleted()) {
                executeCnt += skillToCartMapper.deleteSkillToCart(skillToCart);
            } else if(skill.getModified()) {
                executeCnt += skillToCartMapper.updateSkillToCart(skillToCart, userCd);
            }
        }
        rt.setExecuteCnt(executeCnt);

        return rt;
    }
}