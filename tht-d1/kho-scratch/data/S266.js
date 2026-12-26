makeLesson("S266", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tên",
        "An"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -150,
        55
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Tên"
          ],
          "Bình"
        ],
        [
          [
            "set",
            "Tên",
            "An"
          ]
        ],
        [
          [
            "set",
            "Tên",
            "Bình"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Tên"
          ],
          "An"
        ],
        [
          [
            "go",
            150,
            55
          ]
        ],
        [
          [
            "go",
            -150,
            55
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tên"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Tên"
        ],
        "Bình"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Tên": "An",
    "thirdX": 150
  },
  "hint": "Tên khác:Đổi người nhận thành Bình.",
  "positions": [
    [
      -150,
      -30
    ],
    [
      150,
      -30
    ],
    [
      -150,
      55
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    75
  ],
  "layers": [
    3,
    3,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Thư chỉ gửi cho An (Bạn đồng hành). Bấm Bạn nhỏ chọn tên An/Bình trên thư; bấm Lá thư để kiểm. Tên An thì thư tới An; tên Bình thì trở về tay Bạn nhỏ.",
    "call": "Thư sai quay về tay người gửi",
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
          "Tên": "An",
          "thirdX": 150
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tên": "Bình",
          "thirdX": -150
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Tên": "Bình",
          "thirdX": -150
        }
      }
    ]
  }
});
