makeLesson("S214", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Cánh",
        0
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        -48,
        0
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        0,
        46
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        48,
        0
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "costume",
            "number"
          ],
          1
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "add",
            "Cánh",
            1
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Cánh"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Cánh",
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Cánh": 2,
    "petalCount": 3,
    "markedPetals": 2
  },
  "hint": "Thêm cánh:Thử bốn cánh ở bốn vị trí.",
  "positions": [
    [
      -160,
      -75
    ],
    [
      155,
      -75
    ],
    [
      -48,
      0
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    24,
    24,
    85,
    70
  ],
  "layers": [
    3,
    4,
    1,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Cờ xanh tạo 3 cánh cùng bông ở trái, trên, phải. Bấm từng cánh hồng; cánh đã đếm đổi xanh, bấm lại không tăng. Đếm đủ 3; cờ xanh làm lại.",
    "call": "Hiện số cánh riêng của bông",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -48,
              0
            ],
            "name": "Cánh đếm"
          },
          {
            "point": [
              -48,
              0
            ],
            "name": "Cánh đếm"
          },
          {
            "point": [
              0,
              46
            ],
            "name": "Cánh đếm"
          }
        ],
        "expect": {
          "Cánh": 2,
          "petalCount": 3,
          "markedPetals": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              48,
              0
            ],
            "name": "Cánh đếm"
          }
        ],
        "expect": {
          "Cánh": 1,
          "markedPetals": 1
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -48,
              0
            ],
            "name": "Cánh đếm"
          },
          {
            "point": [
              0,
              46
            ],
            "name": "Cánh đếm"
          },
          {
            "point": [
              48,
              0
            ],
            "name": "Cánh đếm"
          }
        ],
        "expect": {
          "Cánh": 3,
          "markedPetals": 3
        }
      }
    ]
  }
});
