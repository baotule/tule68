makeLesson("S065", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "back",
        "Ngày"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "nextCostume"
      ],
      [
        "either",
        [
          "=",
          [
            "costume",
            "number"
          ],
          2
        ],
        [
          [
            "back",
            "Đêm"
          ],
          [
            "say",
            "Biển"
          ]
        ],
        [
          [
            "back",
            "Ngày"
          ],
          [
            "say",
            "Vườn"
          ]
        ]
      ]
    ]
  ],
  "vars": [],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        1,
        3,
        2,
        0
      ],
      "kind": "variable",
      "wrong": [
        "back",
        "Ngày"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "thirdWear": 2,
    "back": 2,
    "say": "Biển"
  },
  "hint": "Thêm điểm đến:Vẽ mặt vé thứ ba và thêm cảnh.",
  "positions": [
    [
      -145,
      -65
    ],
    [
      145,
      -65
    ],
    [
      0,
      0
    ]
  ],
  "upright": true,
  "sizes": [
    28,
    28,
    90
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Vé có hai mặt xanh Vườn và vàng Biển. Bấm vé lật mặt, phông đổi tới điểm đến tương ứng. Bạn nhỏ và Rô-bốt dùng cùng vé; bấm lại để trở về.",
    "call": "Tên điểm đến hiện trên vé",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "thirdWear": 2,
          "back": 2,
          "say": "Biển"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "thirdWear": 1,
          "back": 1,
          "say": "Vườn"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "thirdWear": 2,
          "back": 2,
          "say": "Biển"
        }
      }
    ]
  }
});
